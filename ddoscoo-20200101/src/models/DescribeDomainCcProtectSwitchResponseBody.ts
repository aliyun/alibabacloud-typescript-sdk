// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDomainCcProtectSwitchResponseBodyProtectSwitchList extends $dara.Model {
  /**
   * @remarks
   * The mode of AI-based intelligent protection. Valid values:
   * - **watch**: warning mode
   * - **defense**: defense mode
   * 
   * @example
   * defense
   */
  aiMode?: string;
  /**
   * @remarks
   * The enabling status of the AI-based intelligent protection feature. Valid values:
   * - **0**: disabled
   * - **1**: enabled
   * 
   * @example
   * 1
   */
  aiRuleEnable?: number;
  /**
   * @remarks
   * The level of AI-based intelligent protection. Valid values:
   * - **level30**: loose
   * - **level60**: normal
   * - **level90**: strict
   * 
   * @example
   * level60
   */
  aiTemplate?: string;
  /**
   * @remarks
   * The enabling status of the blacklists and whitelists feature. Valid values:
   * - **0**: disabled
   * - **1**: enabled
   * 
   * @example
   * 1
   */
  blackWhiteListEnable?: number;
  /**
   * @remarks
   * The enabling status of custom HTTP flood rules. Valid values:
   * - **0**: disabled
   * - **1**: enabled
   * 
   * @example
   * 0
   */
  ccCustomRuleEnable?: number;
  /**
   * @remarks
   * The enabling status of the frequency control (HTTP flood mitigation) feature. Valid values:
   * - **0**: disabled
   * - **1**: enabled
   * 
   * @example
   * 1
   */
  ccEnable?: number;
  /**
   * @remarks
   * The enabling status of custom and accurate HTTP flood mitigation. Valid values:
   * - **open**: enabled
   * - **close**: disabled
   * 
   * @example
   * close
   */
  ccGlobalSwitch?: string;
  /**
   * @remarks
   * The HTTP flood defense pattern. Valid values:
   * - **default**: normal
   * - **gf_under_attack**: emergency
   * - **gf_sos_verify**: strict
   * - **gf_sos_enhance**: very strict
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
   * www.aliyundoc.com
   */
  domain?: string;
  /**
   * @remarks
   * The enabling status of the accurate access control feature. Valid values:
   * - **0**: disabled
   * - **1**: enabled
   * 
   * @example
   * 0
   */
  preciseRuleEnable?: number;
  /**
   * @remarks
   * The enabling status of the location blacklist feature for the domain name. Valid values:
   * - **0**: disabled
   * - **1**: enabled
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

export class DescribeDomainCcProtectSwitchResponseBody extends $dara.Model {
  /**
   * @remarks
   * The enabling status of each protection feature for the website services.
   */
  protectSwitchList?: DescribeDomainCcProtectSwitchResponseBodyProtectSwitchList[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * CF33B4C3-196E-4015-AADD-5CAD00057B80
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
      protectSwitchList: { 'type': 'array', 'itemType': DescribeDomainCcProtectSwitchResponseBodyProtectSwitchList },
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

