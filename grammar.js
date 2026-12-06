module.exports = grammar({
  name: 'nftables',
  extras: $ => [/\s/, $.comment],
  rules: {
    source_file: $ => repeat($._item),
    _item: $ => choice(
      $.command,
      $.block,
      $.keyword,
      $.family,
      $.verdict,
      $.number,
      $.string,
      $.identifier,
      $.punctuation
    ),
    comment: $ => token(seq('#', /.*/)),
    command: $ => choice('flush', 'ruleset', 'add', 'delete', 'insert', 'replace', 'create', 'list', 'define', 'include'),
    keyword: $ => choice('table', 'chain', 'set', 'map', 'element', 'type', 'hook', 'priority', 'policy', 'flags', 'elements', 'typeof', 'counter', 'log', 'limit', 'rate', 'ct', 'state', 'iif', 'oif', 'iifname', 'oifname', 'tcp', 'udp', 'icmp', 'icmpv6', 'dport', 'sport', 'saddr', 'daddr', 'snat', 'dnat', 'masquerade', 'redirect'),
    family: $ => choice('inet', 'ip', 'ip6', 'arp', 'bridge', 'netdev'),
    verdict: $ => choice('accept', 'drop', 'reject', 'return', 'jump', 'goto', 'continue'),
    block: $ => seq('{', repeat($._item), '}'),
    number: $ => /\d+(\.\d+)*(\/\d+)?/,
    string: $ => /"[^"]*"/,
    identifier: $ => /[a-zA-Z_@$][a-zA-Z0-9_.-]*/,
    punctuation: $ => /[;,:=<>!-]+|\[|\]|\(|\)/
  }
});
