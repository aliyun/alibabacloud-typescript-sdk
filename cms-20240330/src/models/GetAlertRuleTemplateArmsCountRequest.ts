// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAlertRuleTemplateArmsCountRequest extends $dara.Model {
  /**
   * @remarks
   * The optional language identifier. The number of templates is calculated based on the current account and the ARMS source region.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The ID of the source region where the ARMS alert rule templates to be queried are located. If this parameter is not specified, `cn-hangzhou` is used.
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

