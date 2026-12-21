// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDataIngestionRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the data ingestion that you want to query.
   * 
   * This parameter is required.
   * 
   * @example
   * alibaba_cloud_sas_netstat_ingestion_173326****
   */
  dataIngestionId?: string;
  /**
   * @remarks
   * The display language of the returned content. Valid values:
   * - zh: Chinese.
   * - en: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The user ID for the member perspective.
   * 
   * @example
   * 173326****
   */
  roleFor?: number;
  static names(): { [key: string]: string } {
    return {
      dataIngestionId: 'DataIngestionId',
      lang: 'Lang',
      regionId: 'RegionId',
      roleFor: 'RoleFor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataIngestionId: 'string',
      lang: 'string',
      regionId: 'string',
      roleFor: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

