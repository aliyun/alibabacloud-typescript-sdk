// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListGatewayFeaturesResponseBodyDataItemsConstraints extends $dara.Model {
  /**
   * @remarks
   * The maximum collection size limit for a single body in bytes. This field is returned based on the managed mode of the gateway deployment cluster and is returned only for log-request-response.
   * 
   * @example
   * 5120
   */
  bodyMaxSizeLimit?: number;
  static names(): { [key: string]: string } {
    return {
      bodyMaxSizeLimit: 'bodyMaxSizeLimit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bodyMaxSizeLimit: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListGatewayFeaturesResponseBodyDataItemsDefinitionValueOptions extends $dara.Model {
  /**
   * @remarks
   * The key used to pass the parameter.
   * 
   * @example
   * KEEP_UNCHANGED
   */
  key?: string;
  /**
   * @remarks
   * The display value.
   * 
   * @example
   * Keep unchanged
   */
  label?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'key',
      label: 'label',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      label: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListGatewayFeaturesResponseBodyDataItemsDefinition extends $dara.Model {
  /**
   * @remarks
   * The default value.
   * 
   * @example
   * "true"
   */
  defaultValue?: string;
  /**
   * @remarks
   * The parameter description.
   * 
   * @example
   * Applies to the request and response phases. Enabling gzip compresses requests and responses, which reduces gateway traffic but increases gateway CPU consumption
   */
  description?: string;
  /**
   * @remarks
   * The display name of the parameter.
   * 
   * @example
   * EnableGzip
   */
  displayName?: string;
  /**
   * @remarks
   * The parameter group. Valid values:
   * - Telemetry: Observability parameters.
   * - Engine: Engine parameters.
   * 
   * @example
   * Engine
   */
  group?: string;
  /**
   * @remarks
   * The input type of the parameter. Valid values:
   * - Trigger: Switch.
   * - Input: Input field.
   * - SingleSelect: Single selection.
   * - MultiSelect: Multiple selection.
   * 
   * @example
   * Trigger
   */
  inputType?: string;
  /**
   * @remarks
   * The maximum length supported for the parameter value. This parameter is valid only when the value type is string.
   * 
   * @example
   * 64
   */
  maxLength?: number;
  /**
   * @remarks
   * The maximum value supported for the parameter. This parameter is valid only when the value type is int32, int64, or float.
   * 
   * @example
   * 65535
   */
  maxValue?: string;
  /**
   * @remarks
   * The minimum length supported for the parameter value. This parameter is valid only when the value type is string.
   * 
   * @example
   * 8
   */
  minLength?: number;
  /**
   * @remarks
   * The minimum value supported for the parameter. This parameter is valid only when the value type is int32, int64, or float.
   * 
   * @example
   * 100
   */
  minValue?: string;
  /**
   * @remarks
   * The parameter name.
   * 
   * @example
   * enable-gzip
   */
  name?: string;
  /**
   * @remarks
   * Indicates whether the parameter is read-only.
   * 
   * @example
   * false
   */
  readOnly?: boolean;
  /**
   * @remarks
   * The regular expression that the parameter value must match. This parameter is valid only when the value type is string.
   * 
   * @example
   * [a-z].*
   */
  regex?: string;
  /**
   * @remarks
   * The list of supported options for the parameter value.
   */
  valueOptions?: ListGatewayFeaturesResponseBodyDataItemsDefinitionValueOptions[];
  /**
   * @remarks
   * The supported types of the parameter value. Valid values:
   * - bool: Boolean.
   * - string: String.
   * - int32: 32-bit integer.
   * - int64: 64-bit integer.
   * - json: JSON format.
   * - array: JSON array format.
   * - float: Floating-point number.
   * 
   * @example
   * bool
   */
  valueType?: string;
  /**
   * @remarks
   * The unit.
   * 
   * @example
   * byte
   */
  valueUnit?: string;
  static names(): { [key: string]: string } {
    return {
      defaultValue: 'defaultValue',
      description: 'description',
      displayName: 'displayName',
      group: 'group',
      inputType: 'inputType',
      maxLength: 'maxLength',
      maxValue: 'maxValue',
      minLength: 'minLength',
      minValue: 'minValue',
      name: 'name',
      readOnly: 'readOnly',
      regex: 'regex',
      valueOptions: 'valueOptions',
      valueType: 'valueType',
      valueUnit: 'valueUnit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defaultValue: 'string',
      description: 'string',
      displayName: 'string',
      group: 'string',
      inputType: 'string',
      maxLength: 'number',
      maxValue: 'string',
      minLength: 'number',
      minValue: 'string',
      name: 'string',
      readOnly: 'boolean',
      regex: 'string',
      valueOptions: { 'type': 'array', 'itemType': ListGatewayFeaturesResponseBodyDataItemsDefinitionValueOptions },
      valueType: 'string',
      valueUnit: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.valueOptions)) {
      $dara.Model.validateArray(this.valueOptions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListGatewayFeaturesResponseBodyDataItems extends $dara.Model {
  /**
   * @remarks
   * The runtime constraints calculated based on the current gateway form. This field is returned only for specific features.
   */
  constraints?: ListGatewayFeaturesResponseBodyDataItemsConstraints;
  /**
   * @remarks
   * The parameter definition.
   */
  definition?: ListGatewayFeaturesResponseBodyDataItemsDefinition;
  /**
   * @remarks
   * The parameter value.
   * 
   * @example
   * "true"
   */
  value?: string;
  /**
   * @remarks
   * The current value state. This field is returned only for the client address preservation parameter of managed Internet-facing NLB instances. Determined indicates that the value is true or false. Undetermined indicates that the value is undetermined and omitted, and the existing configuration is retained. This field is omitted for other parameters.
   * 
   * @example
   * Determined
   */
  valueState?: string;
  static names(): { [key: string]: string } {
    return {
      constraints: 'constraints',
      definition: 'definition',
      value: 'value',
      valueState: 'valueState',
    };
  }

  static types(): { [key: string]: any } {
    return {
      constraints: ListGatewayFeaturesResponseBodyDataItemsConstraints,
      definition: ListGatewayFeaturesResponseBodyDataItemsDefinition,
      value: 'string',
      valueState: 'string',
    };
  }

  validate() {
    if(this.constraints && typeof (this.constraints as any).validate === 'function') {
      (this.constraints as any).validate();
    }
    if(this.definition && typeof (this.definition as any).validate === 'function') {
      (this.definition as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListGatewayFeaturesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of parameter settings.
   */
  items?: ListGatewayFeaturesResponseBodyDataItems[];
  static names(): { [key: string]: string } {
    return {
      items: 'items',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': ListGatewayFeaturesResponseBodyDataItems },
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListGatewayFeaturesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response status code.
   * 
   * @example
   * Ok
   */
  code?: string;
  /**
   * @remarks
   * The response data.
   */
  data?: ListGatewayFeaturesResponseBodyData;
  /**
   * @remarks
   * The response message.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 393E2630-DBE7-5221-AB35-9E740675491A
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: ListGatewayFeaturesResponseBodyData,
      message: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

