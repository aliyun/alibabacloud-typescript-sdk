// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateDataSourceTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to automatically discover new users. Valid values:
   * - enabled: Enabled.
   * - disabled: Disabled.
   * 
   * @example
   * enabled
   */
  autoScanNew?: string;
  /**
   * @remarks
   * Specifies whether to automatically discover new data sources.
   * 
   * @example
   * true
   */
  dataSourceRecognizeEnabled?: boolean;
  /**
   * @remarks
   * The ID of the data source template.
   * 
   * @example
   * alibaba_cloud_actiontrail_event_ingestion
   */
  dataSourceTemplateId?: string;
  /**
   * @remarks
   * The name of the data source template.
   * 
   * @example
   * alibaba_cloud_actiontrail_event_ingestion
   */
  dataSourceTemplateName?: string;
  /**
   * @remarks
   * The language of the response message. Valid values:
   * - **zh** (default): Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The matching rule for Simple Log Service project names.
   * 
   * @example
   * aliyun-cloudsiem-data-173326*******
   */
  logProjectPattern?: string;
  /**
   * @remarks
   * The list of log storage region IDs.
   * 
   * @example
   * cn-hangzhou
   */
  logRegionIds?: string;
  /**
   * @remarks
   * The matching rule for Simple Log Service Logstore names.
   * 
   * @example
   * audit-activity
   */
  logStorePattern?: string;
  /**
   * @remarks
   * The list of user IDs for batch data ingestion.
   */
  logUserIds?: string[];
  /**
   * @remarks
   * The region where the data management center of Threat Analysis is located. You must select the region of the management center based on the region where your assets are located. Valid values:
   * - cn-hangzhou: Assets are located in the Chinese mainland.
   * - ap-southeast-1: Assets are located in regions outside the Chinese mainland.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the user whose perspective the administrator switches to.
   * 
   * @example
   * 173326*******
   */
  roleFor?: number;
  static names(): { [key: string]: string } {
    return {
      autoScanNew: 'AutoScanNew',
      dataSourceRecognizeEnabled: 'DataSourceRecognizeEnabled',
      dataSourceTemplateId: 'DataSourceTemplateId',
      dataSourceTemplateName: 'DataSourceTemplateName',
      lang: 'Lang',
      logProjectPattern: 'LogProjectPattern',
      logRegionIds: 'LogRegionIds',
      logStorePattern: 'LogStorePattern',
      logUserIds: 'LogUserIds',
      regionId: 'RegionId',
      roleFor: 'RoleFor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoScanNew: 'string',
      dataSourceRecognizeEnabled: 'boolean',
      dataSourceTemplateId: 'string',
      dataSourceTemplateName: 'string',
      lang: 'string',
      logProjectPattern: 'string',
      logRegionIds: 'string',
      logStorePattern: 'string',
      logUserIds: { 'type': 'array', 'itemType': 'string' },
      regionId: 'string',
      roleFor: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.logUserIds)) {
      $dara.Model.validateArray(this.logUserIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

