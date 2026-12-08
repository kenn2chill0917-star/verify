import logging
from types import ModuleType

import click
import grpc


def _load_generated_modules() -> tuple[ModuleType, ModuleType]:
    try:
        import geyser_pb2
        import geyser_pb2_grpc
    except ImportError as exc:
        raise click.ClickException(
            "Yellowstone generated Python modules were not found. "
            "Follow examples/python/README.md to generate geyser_pb2.py "
            "and geyser_pb2_grpc.py."
        ) from exc

    return geyser_pb2, geyser_pb2_grpc


class TritonAuthMetadataPlugin(grpc.AuthMetadataPlugin):
    """Attach an access token to every authenticated gRPC call."""

    def __init__(self, x_token: str):
        self.x_token = x_token

    def __call__(
        self,
        context: grpc.AuthMetadataContext,
        callback: grpc.AuthMetadataPluginCallback,
    ) -> None:
        callback((("x-token", self.x_token),), None)


def _channel_target(value: str) -> str:
    target = value.strip()
    if not target:
        raise click.BadParameter("must not be empty")
    if "://" in target:
        raise click.BadParameter("use a host and optional port without a URL scheme")
    return target


@click.command()
@click.option(
    "--rpc-target",
    envvar="RPC_TARGET",
    required=True,
    help="Yellowstone gRPC host and optional port (for example, index.rpcpool.com:443).",
)
@click.option(
    "--x-token",
    envvar="X_TOKEN",
    required=True,
    help="Token sent as x-token metadata with each gRPC call.",
)
def helloworld_geyser(rpc_target: str, x_token: str) -> None:
    """Fetch the latest Solana slot from a Yellowstone gRPC endpoint."""
    target = _channel_target(rpc_target)
    geyser_pb2, geyser_pb2_grpc = _load_generated_modules()

    call_credentials = grpc.metadata_call_credentials(TritonAuthMetadataPlugin(x_token))
    credentials = grpc.composite_channel_credentials(
        grpc.ssl_channel_credentials(),
        call_credentials,
    )

    with grpc.secure_channel(target, credentials=credentials) as channel:
        response = geyser_pb2_grpc.GeyserStub(channel).GetSlot(
            geyser_pb2.GetSlotRequest()
        )
        click.echo(response)


if __name__ == "__main__":
    logging.basicConfig()
    helloworld_geyser()
