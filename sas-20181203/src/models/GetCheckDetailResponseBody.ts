// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCheckDetailResponseBodyAssistInfo extends $dara.Model {
  /**
   * @remarks
   * The link when the help information type is link.
   * 
   * @example
   * https://www.alibabacloud.com/help/en/resource-access-management/latest/faq-about-ram-users
   */
  link?: string;
  /**
   * @remarks
   * The type of the help information for the check item risk. Valid values:
   * 
   * - **text**: Text
   * - **link**: Link
   * 
   * @example
   * text
   */
  type?: string;
  /**
   * @remarks
   * The text content when the help information type is text.
   * 
   * @example
   * Configure an IP address whitelist
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      link: 'Link',
      type: 'Type',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      link: 'string',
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

export class GetCheckDetailResponseBodyCustomConfigs extends $dara.Model {
  /**
   * @remarks
   * The default value string of the custom configuration item.
   * 
   * @example
   * 12
   */
  defaultValue?: string;
  /**
   * @remarks
   * The name of the custom configuration item. It is unique within the same check item.
   * 
   * @example
   * SessionTimeMax
   */
  name?: string;
  /**
   * @remarks
   * The internationalized display name of the custom configuration item.
   * 
   * @example
   * Maximum session time
   */
  showName?: string;
  /**
   * @remarks
   * The JSON string that defines the type of the custom configuration item.
   * 
   * @example
   * {\"type\":\"NUMBER\",\"range\":[1,24]}
   */
  typeDefine?: string;
  /**
   * @remarks
   * The user-configured value string of the custom configuration item.
   * 
   * @example
   * 11
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      defaultValue: 'DefaultValue',
      name: 'Name',
      showName: 'ShowName',
      typeDefine: 'TypeDefine',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defaultValue: 'string',
      name: 'string',
      showName: 'string',
      typeDefine: 'string',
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

export class GetCheckDetailResponseBodyDescription extends $dara.Model {
  /**
   * @remarks
   * The link in the description of the check item.
   * 
   * @example
   * https://www.alibabacloud.com/help/en/object-storage-service/latest/tutorial-implement-data-sharing-across-departments-based-on-bucket-policies
   */
  link?: string;
  /**
   * @remarks
   * The type of the description. Fixed value: text.
   * 
   * @example
   * text
   */
  type?: string;
  /**
   * @remarks
   * The detailed information of the check item description.
   * 
   * @example
   * The MSE instance does not enable authentication by default. If public network access is enabled at the same time, the data in the configuration center may be dragged and there is a security risk.
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      link: 'Link',
      type: 'Type',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      link: 'string',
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

export class GetCheckDetailResponseBodyRepairSettingFlowStep extends $dara.Model {
  /**
   * @remarks
   * The descriptive text of the repair flow step.
   * 
   * @example
   * The first step is to open the calling interface.
   */
  showText?: string;
  /**
   * @remarks
   * The sequence number of the repair flow step.
   * 
   * @example
   * 1
   */
  step?: string;
  static names(): { [key: string]: string } {
    return {
      showText: 'ShowText',
      step: 'Step',
    };
  }

  static types(): { [key: string]: any } {
    return {
      showText: 'string',
      step: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCheckDetailResponseBodyRepairSettingRepairConfigs extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the parameter type is displayed in the console. Valid values:
   * - 0: Displays the rollback and real-time parameter values of the asset.
   * - 1: Displays only the real-time value of the corresponding parameter for the asset.
   * - 2: Not displayed in the console.
   * 
   * @example
   * 0
   */
  consoleParamType?: string;
  /**
   * @remarks
   * Specifies whether the repair parameter supports custom configuration. Valid values:
   * 
   * - **true**: Supported.
   * - **false**: Not supported.
   * 
   * @example
   * true
   */
  customFlag?: boolean;
  /**
   * @remarks
   * Specifies whether the data is encrypted. Valid values:
   * - 0: No encryption is required.
   * - 1: Encrypted transmission is required. 
   * - 2: Encrypted transmission is required, and secondary confirmation from the user is required.
   * 
   * @example
   * 1
   */
  dataTransformType?: string;
  /**
   * @remarks
   * The default value string of the repair configuration parameter.
   * 
   * @example
   * 1
   */
  defaultValue?: string;
  /**
   * @remarks
   * Specifies whether the user needs to fill in this parameter. Valid values:
   * - 0: The parameter has a default value.
   * - 1: The parameter has no default value, and the user must fill it in.
   * - 2: The parameter can be empty.
   * 
   * @example
   * 1
   */
  emptyParamSwitch?: string;
  /**
   * @remarks
   * The array of other repair configuration parameters that are incompatible with this parameter.
   */
  exclusiveName?: string[];
  /**
   * @remarks
   * The ID of the repair configuration flow.
   * 
   * @example
   * 64312d3ee19d470a9b54393dab****
   */
  flowId?: string;
  /**
   * @remarks
   * The name of the custom repair parameter. It is unique within the same check item.
   * 
   * @example
   * navicat
   */
  name?: string;
  /**
   * @remarks
   * The display name of the user repair parameter settings.
   * 
   * @example
   * port
   */
  showName?: string;
  /**
   * @remarks
   * The JSON string that defines the type of the custom configuration item.
   * 
   * @example
   * {\"type\":\"NUMBER\",\"range\":[1,24]}
   */
  typeDefine?: string;
  /**
   * @remarks
   * The usage type of the parameter. Valid values:
   * - 1: The asset parameter required for repair.
   * - 2: The parameter that the user needs to transmit during repair.
   * - 3: The temporary parameter passed by the user.
   * 
   * @example
   * 1
   */
  usageType?: string;
  /**
   * @remarks
   * The user-configured string value of the repair parameter.
   * 
   * @example
   * 2
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      consoleParamType: 'ConsoleParamType',
      customFlag: 'CustomFlag',
      dataTransformType: 'DataTransformType',
      defaultValue: 'DefaultValue',
      emptyParamSwitch: 'EmptyParamSwitch',
      exclusiveName: 'ExclusiveName',
      flowId: 'FlowId',
      name: 'Name',
      showName: 'ShowName',
      typeDefine: 'TypeDefine',
      usageType: 'UsageType',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      consoleParamType: 'string',
      customFlag: 'boolean',
      dataTransformType: 'string',
      defaultValue: 'string',
      emptyParamSwitch: 'string',
      exclusiveName: { 'type': 'array', 'itemType': 'string' },
      flowId: 'string',
      name: 'string',
      showName: 'string',
      typeDefine: 'string',
      usageType: 'string',
      value: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.exclusiveName)) {
      $dara.Model.validateArray(this.exclusiveName);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCheckDetailResponseBodyRepairSetting extends $dara.Model {
  /**
   * @remarks
   * The description of the repair flow.
   */
  flowStep?: GetCheckDetailResponseBodyRepairSettingFlowStep[];
  /**
   * @remarks
   * The input parameter configuration information supported for the check item repair.
   */
  repairConfigs?: GetCheckDetailResponseBodyRepairSettingRepairConfigs[];
  /**
   * @remarks
   * Specifies whether a restart is required after the repair. Valid values:
   * 
   * - **true**: A restart is required.
   * - **false**: No restart is required.
   * 
   * @example
   * true
   */
  repairReset?: boolean;
  /**
   * @remarks
   * Specifies whether the check item supports the repair feature. Valid values:
   * 
   * - **true**: Yes.
   * - **false**: No.
   * 
   * @example
   * true
   */
  repairSupport?: boolean;
  /**
   * @remarks
   * The type of repair supported by the check item. Valid values:
   * 
   * - **1**: Supports repair and rollback operations.
   * - **2**: Supports repair but does not support rollback.
   * - **3**: Redirects to a third-party platform for operations.
   * 
   * @example
   * 1
   */
  repairSupportType?: number;
  static names(): { [key: string]: string } {
    return {
      flowStep: 'FlowStep',
      repairConfigs: 'RepairConfigs',
      repairReset: 'RepairReset',
      repairSupport: 'RepairSupport',
      repairSupportType: 'RepairSupportType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      flowStep: { 'type': 'array', 'itemType': GetCheckDetailResponseBodyRepairSettingFlowStep },
      repairConfigs: { 'type': 'array', 'itemType': GetCheckDetailResponseBodyRepairSettingRepairConfigs },
      repairReset: 'boolean',
      repairSupport: 'boolean',
      repairSupportType: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.flowStep)) {
      $dara.Model.validateArray(this.flowStep);
    }
    if(Array.isArray(this.repairConfigs)) {
      $dara.Model.validateArray(this.repairConfigs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCheckDetailResponseBodySolution extends $dara.Model {
  /**
   * @remarks
   * The link when the Solutions type is link.
   * 
   * @example
   * https://www.alibabacloud.com/help/en/object-storage-service/latest/tutorial-implement-data-sharing-across-departments-based-on-bucket-policies
   */
  link?: string;
  /**
   * @remarks
   * The type of the Solutions to the check item risk. Valid values:
   * 
   * - **text**: Text
   * - **link**: Link
   * 
   * @example
   * text
   */
  type?: string;
  /**
   * @remarks
   * The text content when the Solutions type is text.
   * 
   * @example
   * Enter the MSE product console - registration and configuration center - instance list, click the corresponding instance name to enter the instance details, find the public network whitelist setting option in the basic information, and configure the whitelist according to business needs. It is forbidden to configure 0.0.0.0 or the whitelist as null.
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      link: 'Link',
      type: 'Type',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      link: 'string',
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

export class GetCheckDetailResponseBody extends $dara.Model {
  /**
   * @remarks
   * The help information for the check item.
   */
  assistInfo?: GetCheckDetailResponseBodyAssistInfo;
  /**
   * @remarks
   * The list of custom configuration items for the check item.
   */
  customConfigs?: GetCheckDetailResponseBodyCustomConfigs[];
  /**
   * @remarks
   * The description of the check item.
   */
  description?: GetCheckDetailResponseBodyDescription;
  /**
   * @remarks
   * >Notice: **[Deprecated]** This parameter is deprecated.</notice>
   * 
   * @example
   * true
   * 
   * @deprecated
   */
  repairReset?: string;
  /**
   * @remarks
   * The detailed repair settings for the check item.
   */
  repairSetting?: GetCheckDetailResponseBodyRepairSetting;
  /**
   * @remarks
   * >Notice: **[Deprecated]** This parameter is deprecated.</notice>
   * 
   * @example
   * 1
   * 
   * @deprecated
   */
  repairSupportType?: number;
  /**
   * @remarks
   * The ID of the request. It is a unique identifier generated by Alibaba Cloud for the request and can be used to troubleshoot issues.
   * 
   * @example
   * 15A6ED6A-DBFE-5255-A248-289907809BEC
   */
  requestId?: string;
  /**
   * @remarks
   * The Solutions to the check item risk.
   */
  solution?: GetCheckDetailResponseBodySolution;
  static names(): { [key: string]: string } {
    return {
      assistInfo: 'AssistInfo',
      customConfigs: 'CustomConfigs',
      description: 'Description',
      repairReset: 'RepairReset',
      repairSetting: 'RepairSetting',
      repairSupportType: 'RepairSupportType',
      requestId: 'RequestId',
      solution: 'Solution',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assistInfo: GetCheckDetailResponseBodyAssistInfo,
      customConfigs: { 'type': 'array', 'itemType': GetCheckDetailResponseBodyCustomConfigs },
      description: GetCheckDetailResponseBodyDescription,
      repairReset: 'string',
      repairSetting: GetCheckDetailResponseBodyRepairSetting,
      repairSupportType: 'number',
      requestId: 'string',
      solution: GetCheckDetailResponseBodySolution,
    };
  }

  validate() {
    if(this.assistInfo && typeof (this.assistInfo as any).validate === 'function') {
      (this.assistInfo as any).validate();
    }
    if(Array.isArray(this.customConfigs)) {
      $dara.Model.validateArray(this.customConfigs);
    }
    if(this.description && typeof (this.description as any).validate === 'function') {
      (this.description as any).validate();
    }
    if(this.repairSetting && typeof (this.repairSetting as any).validate === 'function') {
      (this.repairSetting as any).validate();
    }
    if(this.solution && typeof (this.solution as any).validate === 'function') {
      (this.solution as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

