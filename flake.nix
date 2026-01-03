{
  description = "TanStack React + Elysia dev environment";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs = { self, nixpkgs, flake-utils }:
    flake-utils.lib.eachDefaultSystem (system:
      let
        pkgs = nixpkgs.legacyPackages.${system};
      in
      {
        devShells.default = pkgs.mkShell {
          buildInputs = with pkgs; [
            bun
            nodejs_20
            git
          ];

          shellHook = ''
            echo "TanStack React + Elysia Dev Environment"
            echo "Bun: $(bun --version)"
            echo "Node: $(node --version)"
          '';
        };
      }
    );
}
