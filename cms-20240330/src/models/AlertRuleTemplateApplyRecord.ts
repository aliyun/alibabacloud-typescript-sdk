// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AlertRuleTemplateApplyRecord extends $dara.Model {
  /**
   * @example
   * {"workspace":"ws-1","displayName":"CPU 告警"}
   */
  applyConfig?: string;
  /**
   * @example
   * 1680861352600
   */
  gmtCreate?: number;
  /**
   * @example
   * 1680861352600
   */
  gmtModified?: number;
  /**
   * @example
   * 1
   */
  id?: number;
  /**
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @example
   * 12345
   */
  ruleId?: string;
  /**
   * @example
   * SUCCESS
   */
  status?: string;
  /**
   * @example
   * template-prometheus-ack-node-cpu-usage-exceeds-85
   */
  templateUuid?: string;
  /**
   * @example
   * 1654218965343050
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      applyConfig: 'applyConfig',
      gmtCreate: 'gmtCreate',
      gmtModified: 'gmtModified',
      id: 'id',
      regionId: 'regionId',
      ruleId: 'ruleId',
      status: 'status',
      templateUuid: 'templateUuid',
      userId: 'userId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applyConfig: 'string',
      gmtCreate: 'number',
      gmtModified: 'number',
      id: 'number',
      regionId: 'string',
      ruleId: 'string',
      status: 'string',
      templateUuid: 'string',
      userId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

