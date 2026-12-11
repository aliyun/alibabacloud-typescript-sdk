// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EvaluatorVariableExtractorMappingValue extends $dara.Model {
  /**
   * @remarks
   * The evaluation data field to be extracted. The extraction expression applies to the content of this field. This parameter is required when saving the evaluation task. It can be omitted in the test run API and is inferred by the backend from the expression. Multiple variables can share the same source field.
   * 
   * @example
   * trace.output
   */
  originField?: string;
  /**
   * @remarks
   * The extraction method. jsonpath indicates that values are retrieved from the JSON content of the field by using JSONPath. regex indicates that regular expression matching is performed on the full text of the field. If capturing groups are included, the first capturing group is retrieved. If no capturing groups are included, the entire matched segment is retrieved.
   * 
   * @example
   * jsonpath
   */
  type?: string;
  /**
   * @remarks
   * The extraction expression. The meaning is determined by type. If type is jsonpath, enter a JSONPath. You can write a relative path relative to originField (such as $.order.expected) or an absolute path starting from the root (such as $trace.output.order.expected). If type is regex, enter a regular expression. Note that backslashes must be escaped in JSON. The expression syntax is verified when saving. For regular expressions, RE2 compatibility is additionally verified. Syntax such as lookaheads, lookbehinds, backreferences, named groups, atomic groups, and possessive quantifiers is rejected.
   * 
   * @example
   * $.order.expected
   */
  expression?: string;
  static names(): { [key: string]: string } {
    return {
      originField: 'originField',
      type: 'type',
      expression: 'expression',
    };
  }

  static types(): { [key: string]: any } {
    return {
      originField: 'string',
      type: 'string',
      expression: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

