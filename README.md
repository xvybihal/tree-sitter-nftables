# tree-sitter-nftables

A [Tree-sitter](https://tree-sitter.github.io/tree-sitter/) grammar for Linux [nftables](https://netfilter.org/projects/nftables/) configuration files (`.nft`, `nftables.conf`).

## Features

- Structural parsing for tables, chains, sets, maps, flowtables, and stateful objects (`counter`, `quota`, `limit`, `secmark`, `synproxy`, `ct helper`/`timeout`/`expectation`)
- Rules, expressions, verdicts, operators, and literals (IPv4/IPv6/CIDR, MAC addresses, durations, ranges, variables, and set references)
- Directives (`include`, `define`, `redefine`, `undefine`) and top-level `nft` commands (`flush`, `add`, `insert`, `replace`, `delete`, `rename`, `list`, `reset`, etc.)
- Syntax highlighting queries in `queries/highlights.scm`

## Development

Requires the [Tree-sitter CLI](https://tree-sitter.github.io/tree-sitter/cli/overview).

```sh
# Regenerate parser from grammar.js
tree-sitter generate

# Run corpus tests
tree-sitter test
```

## Related

- [zed-nftables](https://tangled.org/vybihal.cz/zed-nftables) — Zed editor extension using this grammar.

## License

MIT — see [LICENSE](LICENSE).
