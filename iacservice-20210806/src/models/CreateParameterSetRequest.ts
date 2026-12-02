// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateParameterSetRequestParameters extends $dara.Model {
  /**
   * @remarks
   * The description of the parameter.
   * 
   * @example
   * preprod OpenPI Paimon training; CPU head + A10 worker; official workerType CPU with gpuSpec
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
   * Specifies whether the parameter is confidential. Confidential parameters are hidden in API responses and the console, and are encrypted for storage.
   */
  secret?: boolean;
  /**
   * @remarks
   * The status of the parameter. Valid values:
   * 
   * HAS_VALUE: A specific value is defined. This is the default value.
   * 
   * EXPLICIT_NULL: The value is explicitly set to null.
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
   * The value of the parameter. For nested lists or maps, submit the value as a JSON string.
   * 
   * @example
   * cn-hangzhou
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

export class CreateParameterSetRequest extends $dara.Model {
  /**
   * @remarks
   * The client token used to ensure request idempotence. Format: [0-9a-zA-Z-]{1,64}. We recommend that you use a UUID.
   * 
   * This parameter is required.
   * 
   * @example
   * a65451293e64979ba7a4b573950217fe
   */
  clientToken?: string;
  /**
   * @remarks
   * The description of the parameter set. The description can be up to 1,024 characters in length.
   * 
   * @example
   * This is parameterSet
   */
  description?: string;
  /**
   * @remarks
   * The name of the parameter set. The name can be up to 128 characters in length and can contain letters, digits, hyphens (-), and underscores (_). The name cannot start with aliyun, acs, alibaba, alicloud, or oos.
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
   */
  parameters?: CreateParameterSetRequestParameters[];
  static names(): { [key: string]: string } {
    return {
      clientToken: 'clientToken',
      description: 'description',
      name: 'name',
      parameters: 'parameters',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      description: 'string',
      name: 'string',
      parameters: { 'type': 'array', 'itemType': CreateParameterSetRequestParameters },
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

