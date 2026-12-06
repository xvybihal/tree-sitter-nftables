/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

const PROTOCOLS = [
  'eth', 'ether', 'vlan', 'arp',
  'ip', 'ip6', 'ipv4', 'ipv6', 'inet', 'bridge', 'netdev',
  'icmp', 'icmpv6', 'ipv6-icmp', 'icmpx', 'igmp',
  'tcp', 'udp', 'udplite', 'sctp', 'dccp',
  'ah', 'esp', 'comp',
  'gre', 'gretap', 'geneve', 'vxlan', 'ipip', 'ip6tnl',
  'hbh', 'frag', 'dst', 'mh', 'th', 'ih',
];

const EXPRESSION_KEYWORDS = [
  'meta', 'ct', 'fib', 'rt', 'socket', 'osf',
  'numgen', 'jhash', 'symhash', 'exthdr',
  'ipsec', 'xfrm', 'cgroupv2', 'last',
];

const STATEMENT_KEYWORDS = [
  'snat', 'dnat', 'masquerade', 'redirect', 'tproxy', 'dup', 'fwd', 'notrack',
  'log', 'counter', 'limit', 'quota', 'meter', 'flow', 'synproxy', 'xt', 'reset',
  'to', 'from', 'set', 'map', 'vmap', 'add', 'update', 'delete', 'offload',
  'prefix', 'group', 'snaplen', 'queue-threshold', 'level',
  'rate', 'over', 'until', 'burst', 'with',
  'exists', 'missing', 'elem',
  'persistent', 'fully-random', 'fullcone',
  'bypass', 'fanout', 'num', 'name', 'used',
  'device', 'devices',
];

// Fields that may appear anywhere inside a rule (including as the first token, e.g. shorthand meta `iifname "lo" accept`).
const RULE_START_FIELD_KEYWORDS = [
  // L2/L3/L4 header fields
  'saddr', 'daddr', 'sport', 'dport', 'protocol', 'nexthdr',
  'length', 'len', 'version', 'hdrlength', 'dscp', 'ecn', 'id',
  'frag-off', 'ttl', 'checksum', 'hoplimit', 'flowlabel',
  'code', 'mtu', 'sequence', 'window', 'urgptr', 'doff',
  'option', 'maxseg', 'mss', 'sack-perm', 'sack0', 'sack1', 'sack2', 'sack3',
  'timestamp', 'tsval', 'tsecr', 'nop', 'eol', 'mptcp',
  'vtag', 'chunk', 'spi', 'cpi', 'pcp', 'dei', 'cfi',
  'ptype', 'htype', 'hlen', 'plen', 'operation', 'vni', 'vsid',
  'wscale', 'gateway',
  // Meta fields (many also work as bare shorthand in rules)
  'iif', 'oif', 'iifname', 'oifname', 'iiftype', 'oiftype',
  'iifgroup', 'oifgroup', 'iifkind', 'oifkind',
  'ibriport', 'obriport', 'ibridgename', 'obridgename',
  'nfproto', 'l4proto', 'l3proto', 'mark', 'priority',
  'skuid', 'skgid', 'nftrace', 'rtclassid', 'pkttype',
  'cpu', 'cgroup', 'random', 'secpath', 'secmark',
  'sdif', 'sdifname', 'time', 'hour', 'day',
  // CT / FIB / RT / Socket / Hash / Object fields
  'state', 'direction', 'status', 'expiration', 'helper',
  'proto-src', 'proto-dst', 'bytes', 'packets', 'avgpkt',
  'zone', 'event', 'label', 'count', 'original', 'reply',
  'check', 'transparent', 'wildcard', 'classid', 'reqid',
  'in', 'out', 'tunnel', 'mod', 'offset', 'seed', 'inc',
  'size', 'timeout', 'expires',
];

// Fields that can appear inside a rule after the first token, but at the start of a chain item
// belong to chain properties (`type filter ...`, `flags offload`).
const CHAIN_PROP_FIELD_KEYWORDS = [
  'type',
  'flags',
];

const BUILTIN_CONSTANTS = [
  // Conntrack states & statuses
  'invalid', 'established', 'related', 'new', 'untracked',
  'expected', 'seen-reply', 'assured', 'confirmed', 'dying',
  // TCP flags
  'fin', 'syn', 'rst', 'psh', 'ack', 'urg', 'cwr',
  // Units
  'second', 'minute', 'week', 'kbytes', 'mbytes', 'gbytes', 'packet',
  // Log levels & flags
  'emerg', 'alert', 'crit', 'err', 'warn', 'notice', 'info', 'debug', 'audit', 'all',
  // Packet / FIB address types
  'unicast', 'broadcast', 'multicast', 'host', 'other', 'local',
  'unspec', 'anycast', 'blackhole', 'unreachable', 'prohibit',
  // Common ICMP / ICMPv6 / reject codes
  'tcp-reset', 'host-unreachable', 'net-unreachable', 'prot-unreachable',
  'port-unreachable', 'net-prohibited', 'host-prohibited', 'admin-prohibited',
  'no-route', 'addr-unreachable', 'echo-request', 'echo-reply',
  'destination-unreachable', 'time-exceeded', 'parameter-problem', 'packet-too-big',
  'nd-router-solicit', 'nd-router-advert', 'nd-neighbor-solicit', 'nd-neighbor-advert',
  'mld-listener-query', 'mld-listener-report', 'mld-listener-done', 'mld2-listener-report',
  // Booleans / toggles
  'true', 'false', 'on', 'off',
];

const DATA_TYPES = [
  'ipv4_addr', 'ipv6_addr', 'ether_addr', 'inet_proto', 'inet_service',
  'mark', 'ifname', 'iface_index', 'iface_type', 'verdict',
  'ct_state', 'ct_dir', 'ct_status', 'ct_event', 'ct_label',
  'secmark', 'counter', 'quota', 'limit', 'synproxy',
  'integer', 'string', 'bitmask', 'boolean', 'time', 'hour', 'day',
  'dscp', 'ecn', 'icmp_type', 'icmp_code', 'icmpv6_type', 'icmpv6_code',
  'icmpx_code', 'igmp_type', 'mh_type', 'tcp_flag', 'dccp_pkttype',
  'pkt_type', 'nf_proto', 'fib_addr', 'classid', 'realm',
  'uid', 'gid', 'devgroup', 'arpop', 'ethertype', 'tproxy', 'cgroupsv2',
];

const TYPEOF_EXTRA_TYPES = DATA_TYPES.filter(
  t => !PROTOCOLS.includes(t)
    && !EXPRESSION_KEYWORDS.includes(t)
    && !RULE_START_FIELD_KEYWORDS.includes(t)
    && !CHAIN_PROP_FIELD_KEYWORDS.includes(t),
);

const WORD_OPERATORS = [
  'and', 'or', 'xor', 'not',
  'eq', 'ne', 'lt', 'gt', 'le', 'ge',
  'lshift', 'rshift',
];

const SYMBOL_OPERATORS = [
  '==', '!=', '<=', '>=', '<', '>',
  '<<', '>>',
  '&', '|', '^', '~', '!',
  '+', '-', '/', '.', '=',
];

/**
 * Zero or more items separated by one or more statement separators (`;` or newline),
 * allowing optional leading and trailing separators.
 */
function sepBlock(item, sep) {
  return seq(
    repeat(sep),
    repeat(seq(item, repeat1(sep))),
    optional(item),
  );
}

module.exports = grammar({
  name: 'nftables',

  word: $ => $.identifier,

  conflicts: $ => [
    [$._rule_start_item, $._range_bound],
    [$._set_key_item, $._range_bound],
  ],

  extras: $ => [
    /[ \t]/,
    $.comment,
    $.line_continuation,
  ],

  rules: {
    source_file: $ => seq(
      optional($.shebang),
      sepBlock($._top_level_statement, $._sep),
    ),

    shebang: $ => token(seq('#!', /[^\r\n]*/)),
    comment: $ => token(seq('#', /[^\r\n]*/)),
    line_continuation: $ => token(seq('\\', /\r?\n/)),
    _nl: $ => /\r?\n/,
    _sep: $ => choice(';', /\r?\n/),

    // =========================================================================
    // Top-level statements
    // =========================================================================

    _top_level_statement: $ => choice(
      $.include_statement,
      $.define_statement,
      $.undefine_statement,
      $.table_declaration,
      $.top_level_chain_declaration,
      $.top_level_set_declaration,
      $.top_level_map_declaration,
      $.top_level_flowtable_declaration,
      $.top_level_stateful_object_declaration,
      $.flush_command,
      $.rule_command,
      $.element_command,
      $.rename_command,
      $.delete_command,
      $.list_command,
      $.reset_command,
      $.describe_command,
      $.monitor_command,
      $.export_command,
    ),

    include_statement: $ => seq(
      'include',
      field('path', choice($.string, $.identifier)),
    ),

    define_statement: $ => seq(
      choice('define', 'redefine'),
      field('name', $.object_name),
      '=',
      field('value', $.define_value),
    ),

    define_value: $ => repeat1($._rule_item),

    undefine_statement: $ => seq(
      'undefine',
      field('name', $.object_name),
    ),

    // =========================================================================
    // Table & top-level object declarations
    // =========================================================================

    table_declaration: $ => seq(
      optional(field('command', alias(choice('add', 'create'), $.command))),
      'table',
      optional(field('family', $.family)),
      field('name', $.object_name),
      optional(field('body', $.table_block)),
    ),

    table_block: $ => seq(
      '{',
      sepBlock($._table_item, $._sep),
      '}',
    ),

    _table_item: $ => choice(
      $.chain_declaration,
      $.set_declaration,
      $.map_declaration,
      $.flowtable_declaration,
      $.stateful_object_declaration,
      $.flags_statement,
      $.comment_statement,
      $.define_statement,
      $.undefine_statement,
      $.include_statement,
    ),

    top_level_chain_declaration: $ => seq(
      optional(field('command', alias(choice('add', 'create'), $.command))),
      'chain',
      optional(field('family', $.family)),
      field('table', $.object_name),
      field('name', $.object_name),
      optional(field('body', $.chain_block)),
    ),

    top_level_set_declaration: $ => seq(
      optional(field('command', alias(choice('add', 'create'), $.command))),
      'set',
      optional(field('family', $.family)),
      field('table', $.object_name),
      field('name', $.object_name),
      optional(field('body', $.set_block)),
    ),

    top_level_map_declaration: $ => seq(
      optional(field('command', alias(choice('add', 'create'), $.command))),
      'map',
      optional(field('family', $.family)),
      field('table', $.object_name),
      field('name', $.object_name),
      optional(field('body', $.map_block)),
    ),

    top_level_flowtable_declaration: $ => seq(
      optional(field('command', alias(choice('add', 'create'), $.command))),
      'flowtable',
      optional(field('family', $.family)),
      field('table', $.object_name),
      field('name', $.object_name),
      optional(field('body', $.flowtable_block)),
    ),

    top_level_stateful_object_declaration: $ => seq(
      optional(field('command', alias(choice('add', 'create'), $.command))),
      field('kind', $.stateful_object_kind),
      optional(field('family', $.family)),
      field('table', $.object_name),
      field('name', $.object_name),
      optional(field('body', $.object_block)),
    ),

    // =========================================================================
    // Imperative / management commands
    // =========================================================================

    flush_command: $ => seq(
      field('command', alias('flush', $.command)),
      choice(
        seq('ruleset', optional(field('family', $.family))),
        seq('table', optional(field('family', $.family)), field('table', $.object_name)),
        seq(
          choice('chain', 'set', 'map', 'meter'),
          optional(field('family', $.family)),
          field('table', $.object_name),
          field('name', $.object_name),
        ),
      ),
    ),

    rule_command: $ => seq(
      field('command', alias(choice('add', 'create', 'insert', 'replace', 'delete', 'destroy'), $.command)),
      'rule',
      optional(field('family', $.family)),
      field('table', $.object_name),
      field('chain', $.object_name),
      optional(seq(choice('position', 'index', 'handle'), field('handle', $.number))),
      optional($.rule),
    ),

    element_command: $ => seq(
      field('command', alias(choice('add', 'create', 'delete', 'destroy', 'get', 'reset'), $.command)),
      'element',
      optional(field('family', $.family)),
      field('table', $.object_name),
      field('set', $.object_name),
      choice($.set_literal, $.variable),
    ),

    rename_command: $ => seq(
      field('command', alias('rename', $.command)),
      'chain',
      optional(field('family', $.family)),
      field('table', $.object_name),
      field('old_name', $.object_name),
      field('new_name', $.object_name),
    ),

    delete_command: $ => seq(
      field('command', alias(choice('delete', 'destroy'), $.command)),
      choice(
        seq(
          'table',
          optional(field('family', $.family)),
          choice(
            seq('handle', field('handle', $.number)),
            field('table', $.object_name),
          ),
        ),
        seq(
          choice('chain', 'set', 'map', 'flowtable', $.stateful_object_kind),
          optional(field('family', $.family)),
          field('table', $.object_name),
          choice(
            seq('handle', field('handle', $.number)),
            field('name', $.object_name),
          ),
        ),
      ),
    ),

    list_command: $ => seq(
      field('command', alias('list', $.command)),
      choice(
        seq('ruleset', optional(field('family', $.family))),
        seq('hooks', optional(field('family', $.family)), optional(seq('device', $._device_name))),
        seq('tables', optional(field('family', $.family))),
        seq(
          choice(
            'chains', 'sets', 'maps', 'flowtables',
            'counters', 'quotas', 'limits', 'secmarks', 'synproxys', 'meters',
            seq('ct', choice('helpers', 'timeouts', 'expectations')),
          ),
          optional(field('family', $.family)),
          optional(field('table', $.object_name)),
        ),
        seq('table', optional(field('family', $.family)), field('table', $.object_name)),
        seq(
          choice('chain', 'set', 'map', 'flowtable', 'meter', $.stateful_object_kind),
          optional(field('family', $.family)),
          field('table', $.object_name),
          field('name', $.object_name),
        ),
      ),
    ),

    reset_command: $ => seq(
      field('command', alias('reset', $.command)),
      choice(
        seq(
          choice('rules', 'counters', 'quotas'),
          optional(field('family', $.family)),
          optional(field('table', $.object_name)),
        ),
        seq(
          choice('rule', 'set', 'map', 'counter', 'quota'),
          optional(field('family', $.family)),
          field('table', $.object_name),
          field('name', $.object_name),
        ),
      ),
    ),

    describe_command: $ => seq(
      field('command', alias('describe', $.command)),
      repeat1($._rule_item),
    ),

    monitor_command: $ => seq(
      field('command', alias('monitor', $.command)),
      repeat($._rule_item),
    ),

    export_command: $ => seq(
      field('command', alias('export', $.command)),
      repeat($._rule_item),
    ),

    // =========================================================================
    // Chains
    // =========================================================================

    chain_declaration: $ => seq(
      'chain',
      field('name', $.object_name),
      field('body', $.chain_block),
    ),

    chain_block: $ => seq(
      '{',
      sepBlock($._chain_item, $._sep),
      '}',
    ),

    _chain_item: $ => choice(
      $.chain_hook_spec,
      $.chain_policy,
      $.flags_statement,
      $.comment_statement,
      $.define_statement,
      $.undefine_statement,
      $.include_statement,
      $.rule,
    ),

    chain_hook_spec: $ => seq(
      'type',
      field('type', $.chain_type),
      'hook',
      field('hook', $.hook_name),
      optional(choice(
        seq('device', field('device', $._device_name)),
        seq('devices', '=', field('devices', choice($.set_literal, $.variable))),
      )),
      'priority',
      field('priority', $.priority_expression),
    ),

    chain_type: $ => choice('filter', 'nat', 'route'),

    hook_name: $ => choice(
      'prerouting', 'input', 'forward', 'output', 'postrouting',
      'ingress', 'egress',
    ),

    _device_name: $ => choice(
      $.string,
      $.wildcard_pattern,
      $.variable,
      $.identifier,
    ),

    priority_expression: $ => choice(
      seq(optional(choice('+', '-')), $.number),
      seq($.standard_priority, optional(seq(choice('+', '-'), $.number))),
      $.variable,
    ),

    standard_priority: $ => choice(
      'raw', 'mangle', 'dstnat', 'filter', 'security', 'srcnat', 'out',
    ),

    chain_policy: $ => seq(
      'policy',
      field('verdict', alias(choice('accept', 'drop'), $.verdict)),
    ),

    // =========================================================================
    // Sets & Maps
    // =========================================================================

    set_declaration: $ => seq(
      'set',
      field('name', $.object_name),
      field('body', $.set_block),
    ),

    set_block: $ => seq(
      '{',
      sepBlock($._set_item, $._sep),
      '}',
    ),

    map_declaration: $ => seq(
      'map',
      field('name', $.object_name),
      field('body', $.map_block),
    ),

    map_block: $ => seq(
      '{',
      sepBlock($._set_item, $._sep),
      '}',
    ),

    _set_item: $ => choice(
      $.type_spec,
      $.typeof_spec,
      $.flags_statement,
      $.timeout_statement,
      $.gc_interval_statement,
      $.size_statement,
      $.policy_statement,
      $.auto_merge_statement,
      $.elements_statement,
      $.comment_statement,
      $.set_stateful_statement,
      $.define_statement,
      $.undefine_statement,
      $.include_statement,
    ),

    type_spec: $ => seq(
      'type',
      field('key', $.type_expression),
      optional(seq(':', field('value', $.type_expression))),
    ),

    type_expression: $ => seq(
      $._type_atom,
      repeat(seq('.', $._type_atom)),
    ),

    _type_atom: $ => choice(
      seq('interval', choice($.data_type, $.identifier)),
      seq('ct', choice('helper', 'timeout', 'expectation')),
      $.data_type,
      $.identifier,
    ),

    data_type: $ => choice(...DATA_TYPES),

    typeof_spec: $ => seq(
      'typeof',
      field('key', $.typeof_expression),
      optional(seq(':', field('value', $.typeof_expression))),
    ),

    typeof_expression: $ => repeat1($._typeof_atom),

    _typeof_atom: $ => choice(
      'interval',
      $.protocol,
      $.expression_keyword,
      $.field_keyword,
      alias(choice(...TYPEOF_EXTRA_TYPES), $.data_type),
      $.raw_payload_expression,
      $.variable,
      '.',
      $.identifier,
    ),

    timeout_statement: $ => seq(
      'timeout',
      choice($.duration, $.number, $.variable),
    ),

    gc_interval_statement: $ => seq(
      'gc-interval',
      choice($.duration, $.number, $.variable),
    ),

    size_statement: $ => seq(
      'size',
      choice($.number, $.variable),
    ),

    policy_statement: $ => seq(
      'policy',
      choice(
        alias(choice('performance', 'memory'), $.builtin_constant),
        $.identifier,
      ),
    ),

    auto_merge_statement: $ => 'auto-merge',

    elements_statement: $ => seq(
      'elements',
      '=',
      choice($.set_literal, $.variable),
    ),

    set_stateful_statement: $ => seq(
      alias(choice('counter', 'limit', 'quota', 'last'), $.statement_keyword),
      repeat($._rule_item),
    ),

    // =========================================================================
    // Flowtables & Stateful objects
    // =========================================================================

    flowtable_declaration: $ => seq(
      'flowtable',
      field('name', $.object_name),
      field('body', $.flowtable_block),
    ),

    flowtable_block: $ => seq(
      '{',
      sepBlock(choice(
        $.flowtable_hook_spec,
        $.devices_statement,
        $.flags_statement,
        $.comment_statement,
        $.set_stateful_statement,
        $.define_statement,
        $.undefine_statement,
        $.include_statement,
      ), $._sep),
      '}',
    ),

    flowtable_hook_spec: $ => seq(
      'hook',
      field('hook', $.hook_name),
      'priority',
      field('priority', $.priority_expression),
    ),

    devices_statement: $ => seq(
      'devices',
      '=',
      choice($.set_literal, $.variable),
    ),

    stateful_object_kind: $ => choice(
      'counter',
      'quota',
      'limit',
      'secmark',
      'synproxy',
      seq('ct', choice('helper', 'timeout', 'expectation')),
    ),

    stateful_object_declaration: $ => seq(
      field('kind', $.stateful_object_kind),
      field('name', $.object_name),
      field('body', $.object_block),
    ),

    object_block: $ => seq(
      '{',
      sepBlock(choice(
        $.comment_statement,
        $.object_policy_statement,
        $.define_statement,
        $.undefine_statement,
        $.include_statement,
        $.object_property,
      ), $._sep),
      '}',
    ),

    object_policy_statement: $ => seq(
      'policy',
      '=',
      choice($.set_literal, $.variable),
    ),

    object_property: $ => seq(
      $._object_prop_start,
      repeat($._rule_item),
    ),

    _object_prop_start: $ => choice(
      alias(choice(...CHAIN_PROP_FIELD_KEYWORDS), $.field_keyword),
      $._rule_start_item,
    ),

    // =========================================================================
    // Shared block statements
    // =========================================================================

    flags_statement: $ => seq(
      'flags',
      $.flag_item,
      repeat(seq(',', $.flag_item)),
    ),

    flag_item: $ => choice(
      alias(
        choice('constant', 'interval', 'timeout', 'dynamic', 'auto-merge', 'offload', 'dormant', 'persist', 'owner'),
        $.builtin_constant,
      ),
      $.identifier,
    ),

    comment_statement: $ => seq(
      'comment',
      field('text', $.string),
    ),

    // =========================================================================
    // Rules & Expressions
    // =========================================================================

    rule: $ => seq(
      $._rule_start_item,
      repeat($._rule_item),
    ),

    _rule_start_item: $ => choice(
      $.verdict_statement,
      $.raw_payload_expression,
      $.range_expression,
      $.cidr,
      $.ipv4_address,
      $.ipv6_address,
      $.mac_address,
      $.duration,
      $.hex_number,
      $.number,
      $.string,
      $.variable,
      $.set_reference,
      $.wildcard_pattern,
      $.wildcard,
      $.set_literal,
      $.parenthesized_expression,
      $.bracketed_expression,
      $.protocol,
      $.expression_keyword,
      $.statement_keyword,
      alias($._rule_start_field_keyword, $.field_keyword),
      $.builtin_constant,
      $.operator,
      ',',
      ':',
      $.identifier,
    ),

    _rule_item: $ => choice(
      $.comment_statement,
      alias(choice(...CHAIN_PROP_FIELD_KEYWORDS), $.field_keyword),
      $._rule_start_item,
    ),

    verdict_statement: $ => choice(
      alias(choice('accept', 'drop', 'reject', 'return', 'continue', 'stolen', 'stop', 'queue'), $.verdict),
      seq(
        alias(choice('jump', 'goto'), $.verdict),
        field('target', $.chain_target),
      ),
    ),

    chain_target: $ => choice(
      $.chain_block,
      $.variable,
      $.string,
      $.identifier,
    ),

    // =========================================================================
    // Set / Map literals & Composite Expressions
    // =========================================================================

    set_literal: $ => seq(
      '{',
      repeat($._nl),
      optional(seq(
        $._set_member,
        repeat($._nl),
        repeat(seq(
          ',',
          repeat($._nl),
          $._set_member,
          repeat($._nl),
        )),
        optional(seq(',', repeat($._nl))),
      )),
      '}',
    ),

    _set_member: $ => choice(
      $.map_entry,
      $.set_element,
    ),

    set_element: $ => repeat1($._set_key_item),

    map_entry: $ => seq(
      field('key', $.set_element),
      ':',
      repeat($._nl),
      field('value', $.map_value),
    ),

    map_value: $ => repeat1($._map_value_item),

    // Everything valid inside a set element or map key (excludes `,`, `:`, `;`, `}`, `\n`)
    _set_key_item: $ => choice(
      $.verdict_statement,
      $.comment_statement,
      $.raw_payload_expression,
      $.range_expression,
      $.cidr,
      $.ipv4_address,
      $.ipv6_address,
      $.mac_address,
      $.duration,
      $.hex_number,
      $.number,
      $.string,
      $.variable,
      $.set_reference,
      $.wildcard_pattern,
      $.wildcard,
      $.set_literal,
      $.parenthesized_expression,
      $.bracketed_expression,
      $.protocol,
      $.expression_keyword,
      $.statement_keyword,
      $.field_keyword,
      $.builtin_constant,
      $.operator,
      $.identifier,
    ),

    // Everything valid on the value side of a map entry (includes `:` for addr:port)
    _map_value_item: $ => choice(
      ':',
      $._set_key_item,
    ),

    parenthesized_expression: $ => seq(
      '(',
      repeat(choice($._rule_item, $._nl)),
      ')',
    ),

    bracketed_expression: $ => seq(
      '[',
      choice($.ipv6_address, $.ipv4_address, $.variable, $.number, $.identifier),
      ']',
    ),

    raw_payload_expression: $ => token(/@(ll|nh|th|ih),\d+,\d+/),

    range_expression: $ => prec.dynamic(1, prec.left(seq(
      field('start', $._range_bound),
      '-',
      field('end', $._range_bound),
    ))),

    _range_bound: $ => choice(
      $.ipv4_address,
      $.ipv6_address,
      $.mac_address,
      $.hex_number,
      $.number,
      $.string,
      $.variable,
    ),

    cidr: $ => seq(
      field('address', choice($.ipv4_address, $.ipv6_address)),
      token.immediate('/'),
      field('prefix', alias(token.immediate(/\d+/), $.number)),
    ),

    // =========================================================================
    // Semantic keyword groups & Tokens
    // =========================================================================

    family: $ => choice('inet', 'ip', 'ip6', 'arp', 'bridge', 'netdev'),
    protocol: $ => choice(...PROTOCOLS),
    expression_keyword: $ => choice(...EXPRESSION_KEYWORDS),
    statement_keyword: $ => choice(...STATEMENT_KEYWORDS),
    _rule_start_field_keyword: $ => choice(...RULE_START_FIELD_KEYWORDS),
    field_keyword: $ => choice($._rule_start_field_keyword, ...CHAIN_PROP_FIELD_KEYWORDS),
    builtin_constant: $ => choice(...BUILTIN_CONSTANTS),
    operator: $ => choice(...WORD_OPERATORS, ...SYMBOL_OPERATORS),

    object_name: $ => choice($.identifier, $.string),

    ipv4_address: $ => token(/\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/),

    ipv6_address: $ => token(choice(
      // Full 8 groups
      /[0-9a-fA-F]{1,4}(:[0-9a-fA-F]{1,4}){7}/,
      // Full 6 groups + IPv4
      /[0-9a-fA-F]{1,4}(:[0-9a-fA-F]{1,4}){5}:(\d{1,3}\.){3}\d{1,3}/,
      // Compressed with trailing IPv4 (e.g. ::ffff:192.0.2.1, ::192.0.2.1)
      /(([0-9a-fA-F]{1,4}:){1,5}:|::)([0-9a-fA-F]{1,4}:){0,4}(\d{1,3}\.){3}\d{1,3}/,
      // Compressed with leading and trailing groups (e.g. 2001:db8::1)
      /([0-9a-fA-F]{1,4}:){1,6}(:[0-9a-fA-F]{1,4}){1,6}/,
      // Compressed with leading groups only (e.g. fe80::, 2001:db8::)
      /([0-9a-fA-F]{1,4}:){1,7}:/,
      // Compressed with trailing groups only (e.g. ::1, ::ffff:0:1)
      /:(:[0-9a-fA-F]{1,4}){1,7}/,
      // Unspecified address
      /::/,
    )),

    mac_address: $ => token(/[0-9a-fA-F]{2}(:[0-9a-fA-F]{2}){5}/),

    duration: $ => token(choice(
      /\d+d(\d+h)?(\d+m)?(\d+ms|\d+s)?/,
      /\d+h(\d+m)?(\d+ms|\d+s)?/,
      /\d+m(\d+ms|\d+s)?/,
      /\d+(ms|s)/,
    )),

    hex_number: $ => token(/0[xX][0-9a-fA-F]+/),
    number: $ => token(/\d+/),

    string: $ => seq(
      '"',
      repeat(choice(
        alias(token.immediate(prec(1, /[^"\\\r\n]+/)), $.string_content),
        $.escape_sequence,
      )),
      '"',
    ),

    escape_sequence: $ => token.immediate(seq('\\', /./)),

    variable: $ => token(seq('$', /[a-zA-Z_][a-zA-Z0-9_-]*/)),
    set_reference: $ => token(seq('@', /[a-zA-Z_][a-zA-Z0-9_.-]*/)),

    wildcard_pattern: $ => token(/[a-zA-Z_][a-zA-Z0-9_.-]*\*/),
    wildcard: $ => '*',

    identifier: $ => /[a-zA-Z_][a-zA-Z0-9_-]*(\.[a-zA-Z0-9_-]+)*/,
  },
});
