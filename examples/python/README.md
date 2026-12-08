# Python Yellowstone gRPC example

This example is adapted from the authenticated Python client in
[`rpcpool/yellowstone-grpc`](https://github.com/rpcpool/yellowstone-grpc/commit/d0bbfbba23e38a92f5de2119f330928ecd8508b7).
It creates a TLS channel, sends an `x-token` credential with the request, and
calls Yellowstone's `GetSlot` method.

## Install

From `examples/python`, create a virtual environment and install the pinned
dependencies:

```sh
python -m venv venv
. venv/bin/activate
python -m pip install -U pip
python -m pip install -r requirements.txt
```

## Generate the protobuf bindings

This repository does not vendor Yellowstone's `.proto` files. Check out
`yellowstone-grpc` separately, then generate the Python modules into this
directory:

```sh
python -m grpc_tools.protoc \
  -I /path/to/yellowstone-grpc/yellowstone-grpc-proto/proto \
  --python_out=. \
  --pyi_out=. \
  --grpc_python_out=. \
  /path/to/yellowstone-grpc/yellowstone-grpc-proto/proto/*.proto
```

The generated files are local build artifacts and must not contain or require
an access token.

## Run

Provide the gRPC target without an `https://` prefix. Pass the token through
the `X_TOKEN` environment variable rather than exposing it in shell history:

```sh
export RPC_TARGET='index.rpcpool.com:443'
export X_TOKEN='<your-token>'
python helloworld_geyser.py
```

The same values can be passed as `--rpc-target` and `--x-token`. A value such as
`2625ae71-0823-41b3-b3bc-4ff89d762d52` is only an example and will not
authenticate.

Print the command help:

```sh
python helloworld_geyser.py --help
```

The TLS credentials use the host's CA trust store. The call credentials attach
`x-token` metadata to the `GetSlot` request. Do not disable certificate
verification for production endpoints.
