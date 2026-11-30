// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class Function extends $dara.Model {
  /**
   * @remarks
   * The name of the function implementation class.
   * 
   * This parameter is required.
   * 
   * @example
   * com.example.flink.MyFunction
   */
  className?: string;
  /**
   * @remarks
   * The description of the function.
   * 
   * @example
   * Custom function description
   */
  description?: string;
  /**
   * @remarks
   * FUNCTION_LANGUAGE_INVALID: <code>FUNCTION_LANGUAGE_INVALID = 0;</code>, FUNCTION_LANGUAGE_JAVA: <code>FUNCTION_LANGUAGE_JAVA = 1;</code>, FUNCTION_LANGUAGE_SCALA: <code>FUNCTION_LANGUAGE_SCALA = 2;</code>, FUNCTION_LANGUAGE_PYTHON: <code>FUNCTION_LANGUAGE_PYTHON = 3;</code>
   * 
   * This parameter is required.
   * 
   * @example
   * FUNCTION_LANGUAGE_JAVA
   */
  functionLanguage?: string;
  /**
   * @remarks
   * FUNCTION_TYPE_INVALID: <code>FUNCTION_TYPE_INVALID = 0;</code>, FUNCTION_TYPE_FLINK: <code>FUNCTION_TYPE_FLINK = 1;</code>, FUNCTION_TYPE_UNKNOWN_EXTERNAL: <code>FUNCTION_TYPE_UNKNOWN_EXTERNAL = 2;</code>
   * 
   * This parameter is required.
   * 
   * @example
   * FUNCTION_TYPE_FLINK
   */
  functionType?: string;
  /**
   * @remarks
   * The timestamp of the last modification of the function.
   * 
   * @example
   * 1794225600000
   */
  gmtModified?: number;
  /**
   * @remarks
   * The name of the function.
   * 
   * This parameter is required.
   * 
   * @example
   * myFunction
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      className: 'className',
      description: 'description',
      functionLanguage: 'functionLanguage',
      functionType: 'functionType',
      gmtModified: 'gmtModified',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      className: 'string',
      description: 'string',
      functionLanguage: 'string',
      functionType: 'string',
      gmtModified: 'number',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

