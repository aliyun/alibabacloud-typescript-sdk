// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateAlertRuleTemplateArmsSyncRequest extends $dara.Model {
  /**
   * @remarks
   * The business source (monitoring type). Valid values:
   * - CI: CloudInsight.
   * - CMS_ENT: Hybrid Cloud Monitoring.
   * 
   * @example
   * CMS_ENT
   */
  lang?: string;
  /**
   * @remarks
   * The region ID used to synchronize ARMS alert rule templates.
   * 
   * @example
   * cn-hangzhou
   */
  syncRegionId?: string;
  static names(): { [key: string]: string } {
    return {
      lang: 'lang',
      syncRegionId: 'syncRegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lang: 'string',
      syncRegionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

