// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateParameterSetAttributeRequestParameters extends $dara.Model {
  /**
   * @remarks
   * The description of the parameter.
   * 
   * @example
   * workspace api monitor update test
   */
  description?: string;
  /**
   * @remarks
   * The name of the parameter.
   * 
   * @example
   * region
   */
  name?: string;
  /**
   * @remarks
   * Specifies whether the parameter is a secret parameter. Secret parameters are hidden in API responses and the console, and are stored in an encrypted manner.
   */
  secret?: boolean;
  /**
   * @remarks
   * The status of the parameter. Valid values:
   * - HAS_VALUE: A specific value is defined. This is the default value.
   * - EXPLICIT_NULL: The value is explicitly set to null.
   * 
   * @example
   * HAS_VALUE
   */
  status?: string;
  /**
   * @remarks
   * The type of the parameter. Valid values: string, number, bool, map(string), and list(string).
   * 
   * @example
   * string
   */
  type?: string;
  /**
   * @remarks
   * The value of the parameter. For complex types, use a JSON string.
   * 
   * @example
   * cn-zhangjiakou
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      name: 'name',
      secret: 'secret',
      status: 'status',
      type: 'type',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      name: 'string',
      secret: 'boolean',
      status: 'string',
      type: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateParameterSetAttributeRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the parameter set. The maximum length is 1,024 characters.
   * 
   * @example
   * This is parameterSet
   */
  description?: string;
  /**
   * @remarks
   * The name of the parameter set. The maximum length is 128 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * demo
   */
  name?: string;
  /**
   * @remarks
   * The list of parameters.
   * 
   * @example
   * {"region":"cn-hangzhou","vpcId":"vpc-bp145sc90s26q0qbkfb6i","functionName":"filemgr-cn-hangzhou-063fd4aead","mountPointsServerAddr":"063fd4aead-dex50.cn-hangzhou.nas.aliyuncs.com"}
   */
  parameters?: UpdateParameterSetAttributeRequestParameters[];
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      name: 'name',
      parameters: 'parameters',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      name: 'string',
      parameters: { 'type': 'array', 'itemType': UpdateParameterSetAttributeRequestParameters },
    };
  }

  validate() {
    if(Array.isArray(this.parameters)) {
      $dara.Model.validateArray(this.parameters);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

