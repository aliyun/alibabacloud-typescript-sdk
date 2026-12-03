// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeConditionIPBInfoRequest extends $dara.Model {
  /**
   * @remarks
   * The configuration ID. Valid values:
   * 
   * - condition_country_config_cn: a mapping list of Chinese country names and their corresponding codes
   * - condition_country_config_en: a mapping list of English country names and their corresponding codes
   * - esa_condition_subdivision_1_config_cn: a mapping list of Chinese region (first-level administrative division) names and their corresponding codes
   * - esa_condition_subdivision_1_config_en: a mapping list of English region (first-level administrative division) names and their corresponding codes
   * - esa_condition_isp_config_cn: a mapping list of Chinese ISP names and their corresponding codes
   * - esa_condition_isp_config_en: a mapping list of English ISP names and their corresponding codes
   * - esa_condition_lb_region_config_cn: a mapping list of Chinese load balancing region names and their corresponding codes
   * - esa_condition_lb_region_config_en: a mapping list of English load balancing region names and their corresponding codes
   * 
   * This parameter is required.
   * 
   * @example
   * condition_country_config_cn
   */
  dataId?: string;
  static names(): { [key: string]: string } {
    return {
      dataId: 'DataId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

