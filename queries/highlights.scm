; Base fallbacks (more specific contextual captures follow below)
(identifier) @variable
(string) @string
(escape_sequence) @string.escape

; Comments & shebang
(comment) @comment
(shebang) @preproc

; Directives
[
  "include"
  "define"
  "redefine"
  "undefine"
] @preproc

; Commands & structural keywords
(command) @keyword
(stateful_object_kind) @keyword
(expression_keyword) @keyword
(statement_keyword) @keyword

[
  "table"
  "chain"
  "set"
  "map"
  "flowtable"
  "element"
  "rule"
  "ruleset"
  "hooks"
  "tables"
  "chains"
  "sets"
  "maps"
  "flowtables"
  "counters"
  "quotas"
  "limits"
  "secmarks"
  "synproxys"
  "meters"
  "meter"
  "helpers"
  "timeouts"
  "expectations"
  "rules"
  "ct"
  "helper"
  "timeout"
  "expectation"
  "counter"
  "quota"
  "type"
  "typeof"
  "hook"
  "priority"
  "policy"
  "flags"
  "device"
  "devices"
  "elements"
  "gc-interval"
  "size"
  "auto-merge"
  "comment"
  "handle"
  "position"
  "index"
  "interval"
] @keyword

; Verdicts
(verdict) @function

; Families, protocols, data types, chain types
(family) @type
(data_type) @type.builtin
(protocol) @type.builtin
(chain_type) @type.builtin

; Hooks, standard priorities, builtin constants
(hook_name) @constant.builtin
(standard_priority) @constant.builtin
(builtin_constant) @constant.builtin
(wildcard) @constant.builtin
(wildcard_pattern) @string.special

; Fields & properties
(field_keyword) @property

; Variables, set references, raw payloads
(variable) @variable.special
(set_reference) @constant @label
(raw_payload_expression) @function

; Literals
(ipv4_address) @constant
(ipv6_address) @constant
(mac_address) @constant
(number) @number
(hex_number) @number
(duration) @number

; Operators & punctuation
(operator) @operator

[
  "="
  ":"
  "."
  "-"
  "+"
  "/"
] @operator

[
  "{"
  "}"
  "("
  ")"
  "["
  "]"
] @punctuation.bracket

[
  ","
  ";"
] @punctuation.delimiter

; Context-specific declaration & target names (override base identifier/string)
(table_declaration
  name: (object_name
    (identifier) @type))

(chain_declaration
  name: (object_name
    (identifier) @function))

(top_level_chain_declaration
  table: (object_name
    (identifier) @type)
  name: (object_name
    (identifier) @function))

(set_declaration
  name: (object_name
    (identifier) @constant @label))

(top_level_set_declaration
  table: (object_name
    (identifier) @type)
  name: (object_name
    (identifier) @constant @label))

(map_declaration
  name: (object_name
    (identifier) @constant @label))

(top_level_map_declaration
  table: (object_name
    (identifier) @type)
  name: (object_name
    (identifier) @constant @label))

(flowtable_declaration
  name: (object_name
    (identifier) @constant @label))

(top_level_flowtable_declaration
  table: (object_name
    (identifier) @type)
  name: (object_name
    (identifier) @constant @label))

(stateful_object_declaration
  name: (object_name
    (identifier) @constant @label))

(top_level_stateful_object_declaration
  table: (object_name
    (identifier) @type)
  name: (object_name
    (identifier) @constant @label))

(define_statement
  name: (object_name
    (identifier) @variable.special))

(undefine_statement
  name: (object_name
    (identifier) @variable.special))

(verdict_statement
  target: (chain_target
    (identifier) @function))

(verdict_statement
  target: (chain_target
    (string) @function))

(rule_command
  table: (object_name
    (identifier) @type)
  chain: (object_name
    (identifier) @function))

(flush_command
  table: (object_name
    (identifier) @type))

(delete_command
  table: (object_name
    (identifier) @type))

(rename_command
  table: (object_name
    (identifier) @type)
  old_name: (object_name
    (identifier) @function)
  new_name: (object_name
    (identifier) @function))
