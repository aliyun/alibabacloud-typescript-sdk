// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSecurityEventOperationsResponseBodySecurityEventOperationsResponseMappingMarkFields extends $dara.Model {
  /**
   * @remarks
   * The description of the whitelist handling for precise defense.
   * 
   * @example
   * test
   */
  description?: string;
  /**
   * @remarks
   * Indicates whether the value of the current whitelisted field can be modified. Valid values:
   * - **CUSTOM**: Modifiable.
   * - **SYSTEM**: Unmodifiable.
   * 
   * @example
   * CUSTOM
   */
  fillType?: string;
  /**
   * @remarks
   * The maximum length of the input for the whitelist handling information for precise defense.
   * 
   * @example
   * 2048
   */
  maxLength?: number;
  /**
   * @remarks
   * The minimum length of the input for the whitelist handling information for precise defense.
   * 
   * @example
   * 1024
   */
  minLength?: number;
  /**
   * @remarks
   * The name of the field supported for whitelisting in precise defense.
   * 
   * @example
   * pid
   */
  name?: string;
  /**
   * @remarks
   * Indicates whether the parameter is required. Valid values:
   * - **true**: Required.
   * - **false**: Optional.
   * 
   * @example
   * true
   */
  required?: boolean;
  /**
   * @remarks
   * The display name of the field to be whitelisted that can be configured in the whitelist rule.
   * 
   * @example
   * pid
   */
  showName?: string;
  /**
   * @remarks
   * The display name of the field supported for whitelisting in precise defense.
   * 
   * @example
   * 1791
   */
  showValue?: string;
  /**
   * @remarks
   * The value of the field supported for whitelisting in precise defense.
   * 
   * @example
   * 1791
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      fillType: 'FillType',
      maxLength: 'MaxLength',
      minLength: 'MinLength',
      name: 'Name',
      required: 'Required',
      showName: 'ShowName',
      showValue: 'ShowValue',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      fillType: 'string',
      maxLength: 'number',
      minLength: 'number',
      name: 'string',
      required: 'boolean',
      showName: 'string',
      showValue: 'string',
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

export class DescribeSecurityEventOperationsResponseBodySecurityEventOperationsResponseMarkField extends $dara.Model {
  /**
   * @remarks
   * The alias of the field to be whitelisted in the configured whitelist rule.
   * 
   * @example
   * file path
   */
  filedAliasName?: string;
  /**
   * @remarks
   * The field to be whitelisted in the configured whitelist rule.
   * 
   * @example
   * gmtModified
   */
  filedName?: string;
  /**
   * @remarks
   * The wildcard in the configured whitelist rule. Valid values:
   * - **contains**: Contains.
   * - **notContains**: Does not contain.
   * - **regex**: Regular expression.
   * - **strEqual**: Equal to.
   * - **strNotEqual**: Not equal to.
   * 
   * @example
   * contains
   */
  markMisType?: string;
  /**
   * @remarks
   * The rule value of the configured whitelist rule.
   * 
   * @example
   * 2022-04-25 10:11:04
   */
  markMisValue?: string;
  /**
   * @remarks
   * The information about the specific operations supported for adding to the whitelist.
   */
  supportedMisType?: string[];
  /**
   * @remarks
   * The UUID of the server where the alert event occurred.
   * 
   * @example
   * 3d6b4a75-c28f-447b-9142-38f6252c****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      filedAliasName: 'FiledAliasName',
      filedName: 'FiledName',
      markMisType: 'MarkMisType',
      markMisValue: 'MarkMisValue',
      supportedMisType: 'SupportedMisType',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      filedAliasName: 'string',
      filedName: 'string',
      markMisType: 'string',
      markMisValue: 'string',
      supportedMisType: { 'type': 'array', 'itemType': 'string' },
      uuid: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.supportedMisType)) {
      $dara.Model.validateArray(this.supportedMisType);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSecurityEventOperationsResponseBodySecurityEventOperationsResponseMarkFieldsSource extends $dara.Model {
  /**
   * @remarks
   * The alias of the field to be whitelisted that can be configured in the whitelist rule.
   * 
   * @example
   * file path
   */
  filedAliasName?: string;
  /**
   * @remarks
   * The field to be whitelisted that can be configured in the whitelist rule.
   * 
   * @example
   * gmtModified
   */
  filedName?: string;
  /**
   * @remarks
   * The rule value for configuring the whitelist rule.
   * 
   * @example
   * contains
   */
  markMisValue?: string;
  /**
   * @remarks
   * The information about the specific operations supported for adding to the whitelist.
   */
  supportedMisType?: string[];
  static names(): { [key: string]: string } {
    return {
      filedAliasName: 'FiledAliasName',
      filedName: 'FiledName',
      markMisValue: 'MarkMisValue',
      supportedMisType: 'SupportedMisType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      filedAliasName: 'string',
      filedName: 'string',
      markMisValue: 'string',
      supportedMisType: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.supportedMisType)) {
      $dara.Model.validateArray(this.supportedMisType);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSecurityEventOperationsResponseBodySecurityEventOperationsResponse extends $dara.Model {
  /**
   * @remarks
   * The list of whitelist handling information for precise defense.
   */
  mappingMarkFields?: DescribeSecurityEventOperationsResponseBodySecurityEventOperationsResponseMappingMarkFields[];
  /**
   * @remarks
   * The list of configuration information when the handling method is **advance_mark_mis_info**.
   */
  markField?: DescribeSecurityEventOperationsResponseBodySecurityEventOperationsResponseMarkField[];
  /**
   * @remarks
   * The list of configuration types available for the whitelist operation.
   */
  markFieldsSource?: DescribeSecurityEventOperationsResponseBodySecurityEventOperationsResponseMarkFieldsSource[];
  /**
   * @remarks
   * The handling method for the alert. Valid values:
   * 
   * - **block_ip**: Block.
   * - **advance_mark_mis_info**: Add to whitelist.
   * - **ignore**: Ignore.
   * - **manual_handled**: Manually handled.
   * - **kill_process**: Terminate process.
   * - **cleanup**: Deep scan and remove.
   * - **kill_and_quara**: Scan and remove viruses.
   * - **disable_malicious_defense**: Disable malicious behavior defense.
   * - **client_problem_check**: Troubleshoot.
   * - **quara**: Quarantine.
   * - **defense_mark_mis_info**: Defend only without notification.
   * - **rm_defense_mark_mis_info**: Enable message notification.
   * - **rm_mark_mis_info**: Remove from whitelist.
   * - **cancle_manual**: Cancel manual handling.
   * 
   * @example
   * advance_mark_mis_info
   */
  operationCode?: string;
  /**
   * @remarks
   * The configuration of the sub-operation for the alert event handling method.
   * 
   * > This parameter is required only when the value of **OperationCode** is **kill_and_quara** or **block_ip**. If **OperationCode** is set to other values, this parameter can be left empty.
   * 
   * @example
   * {"expireTime":1641566807783}
   */
  operationParams?: string;
  /**
   * @remarks
   * Indicates whether the current edition of Security Center supports handling this alert. Valid values:
   * 
   * - **true**: Supported.
   * - **false**: Not supported.
   * 
   * @example
   * false
   */
  userCanOperate?: boolean;
  static names(): { [key: string]: string } {
    return {
      mappingMarkFields: 'MappingMarkFields',
      markField: 'MarkField',
      markFieldsSource: 'MarkFieldsSource',
      operationCode: 'OperationCode',
      operationParams: 'OperationParams',
      userCanOperate: 'UserCanOperate',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mappingMarkFields: { 'type': 'array', 'itemType': DescribeSecurityEventOperationsResponseBodySecurityEventOperationsResponseMappingMarkFields },
      markField: { 'type': 'array', 'itemType': DescribeSecurityEventOperationsResponseBodySecurityEventOperationsResponseMarkField },
      markFieldsSource: { 'type': 'array', 'itemType': DescribeSecurityEventOperationsResponseBodySecurityEventOperationsResponseMarkFieldsSource },
      operationCode: 'string',
      operationParams: 'string',
      userCanOperate: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.mappingMarkFields)) {
      $dara.Model.validateArray(this.mappingMarkFields);
    }
    if(Array.isArray(this.markField)) {
      $dara.Model.validateArray(this.markField);
    }
    if(Array.isArray(this.markFieldsSource)) {
      $dara.Model.validateArray(this.markFieldsSource);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSecurityEventOperationsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request. It is a unique identifier generated by Alibaba Cloud for the request and can be used for troubleshooting.
   * 
   * @example
   * B7A2000F-497E-5DA0-B14D-615CD410DD7E
   */
  requestId?: string;
  /**
   * @remarks
   * The detailed list of operations available for handling alert events.
   */
  securityEventOperationsResponse?: DescribeSecurityEventOperationsResponseBodySecurityEventOperationsResponse[];
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      securityEventOperationsResponse: 'SecurityEventOperationsResponse',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      securityEventOperationsResponse: { 'type': 'array', 'itemType': DescribeSecurityEventOperationsResponseBodySecurityEventOperationsResponse },
    };
  }

  validate() {
    if(Array.isArray(this.securityEventOperationsResponse)) {
      $dara.Model.validateArray(this.securityEventOperationsResponse);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

