// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeWebCcProtectSwitchResponseBodyProtectSwitchList extends $dara.Model {
  /**
   * @remarks
   * The mode of the AI intelligent protection feature. Valid values:
   * - **watch**: Warning mode.
   * - **defense**: Defense mode.
   * 
   * @example
   * defense
   */
  aiMode?: string;
  /**
   * @remarks
   * The enabling status of the AI intelligent protection feature. Valid values:
   * - **0**: Disabled.
   * - **1**: Enabled.
   * 
   * @example
   * 1
   */
  aiRuleEnable?: number;
  /**
   * @remarks
   * The level of the AI intelligent protection feature. Valid values:
   * - **level30**: Loose.
   * - **level60**: Normal.
   * - **level90**: Strict.
   * 
   * @example
   * level60
   */
  aiTemplate?: string;
  /**
   * @remarks
   * The enabling status of the blacklists and whitelists feature for the domain name. Valid values:
   * - **0**: Disabled.
   * - **1**: Enabled.
   * 
   * @example
   * 1
   */
  blackWhiteListEnable?: number;
  /**
   * @remarks
   * The enabling status of the custom Frequency Control feature. Valid values:
   * - **0**: Disabled.
   * - **1**: Enabled.
   * 
   * @example
   * 0
   */
  ccCustomRuleEnable?: number;
  /**
   * @remarks
   * The enabling status of the Frequency Control feature. Valid values:
   * - **0**: Disabled.
   * - **1**: Enabled.
   * 
   * @example
   * 1
   */
  ccEnable?: number;
  /**
   * @remarks
   * The enabling status of the custom and accurate HTTP flood mitigation features. Valid values:
   * - **open**: Enabled.
   * - **close**: Disabled.
   * 
   * @example
   * close
   */
  ccGlobalSwitch?: string;
  /**
   * @remarks
   * The mode of the Frequency Control feature. Valid values:
   * - **default**: Normal.
   * - **gf_under_attack**: Emergency.
   * - **gf_sos_verify**: Strict.
   * - **gf_sos_enhance**: Extremely Strict.
   * 
   * @example
   * default
   */
  ccTemplate?: string;
  /**
   * @remarks
   * The domain name of the website.
   * 
   * @example
   * www.aliyun.com
   */
  domain?: string;
  /**
   * @remarks
   * The enabling status of the Accurate Access Control feature. Valid values:
   * - **0**: Disabled.
   * - **1**: Enabled.
   * 
   * @example
   * 0
   */
  preciseRuleEnable?: number;
  /**
   * @remarks
   * The enabling status of the Location Blacklist feature for the domain name. Valid values:
   * - **0**: Disabled.
   * - **1**: Enabled.
   * 
   * @example
   * 0
   */
  regionBlockEnable?: number;
  static names(): { [key: string]: string } {
    return {
      aiMode: 'AiMode',
      aiRuleEnable: 'AiRuleEnable',
      aiTemplate: 'AiTemplate',
      blackWhiteListEnable: 'BlackWhiteListEnable',
      ccCustomRuleEnable: 'CcCustomRuleEnable',
      ccEnable: 'CcEnable',
      ccGlobalSwitch: 'CcGlobalSwitch',
      ccTemplate: 'CcTemplate',
      domain: 'Domain',
      preciseRuleEnable: 'PreciseRuleEnable',
      regionBlockEnable: 'RegionBlockEnable',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aiMode: 'string',
      aiRuleEnable: 'number',
      aiTemplate: 'string',
      blackWhiteListEnable: 'number',
      ccCustomRuleEnable: 'number',
      ccEnable: 'number',
      ccGlobalSwitch: 'string',
      ccTemplate: 'string',
      domain: 'string',
      preciseRuleEnable: 'number',
      regionBlockEnable: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeWebCcProtectSwitchResponseBody extends $dara.Model {
  /**
   * @remarks
   * The enabling status of each protection feature for the website services.
   */
  protectSwitchList?: DescribeWebCcProtectSwitchResponseBodyProtectSwitchList[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 3ADD9EED-CA4B-488C-BC82-01B0B899363D
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      protectSwitchList: 'ProtectSwitchList',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      protectSwitchList: { 'type': 'array', 'itemType': DescribeWebCcProtectSwitchResponseBodyProtectSwitchList },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.protectSwitchList)) {
      $dara.Model.validateArray(this.protectSwitchList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

