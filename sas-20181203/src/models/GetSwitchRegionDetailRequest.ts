// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSwitchRegionDetailRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the language for requests and responses. Default value: **zh**. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * en
   */
  lang?: string;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The service switchover type. Valid values:
   * 
   * - **sg_switch**: Migrates server connections from China to Singapore.
   * - **sls_meta_version_switch_stage_1**: Upgrades and switches the delivery fields for log analysis.
   * 
   * @example
   * sg_switch
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      lang: 'Lang',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lang: 'string',
      resourceDirectoryAccountId: 'number',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

