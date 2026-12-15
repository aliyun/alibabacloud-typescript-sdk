// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDataConnectorRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the configuration item for the Kafka or S3 instance connected to the data connector in the multi-cloud configuration.
   * 
   * @example
   * kafkaconsumer-ap-guangzhou.cls.tencentyun.com:9095_xxxxx
   */
  authConfigId?: string;
  /**
   * @remarks
   * The cloud service to which the authentication configuration belongs.
   * 
   * @example
   * salesForceRestAPI
   */
  authConfigProduct?: string;
  /**
   * @remarks
   * The name of the authentication vendor.
   * 
   * @example
   * SALESFORCE
   */
  authConfigVendor?: string;
  /**
   * @remarks
   * The configuration information of the data connector.
   * 
   * This parameter is required.
   * 
   * @example
   * "{\"endpoint\":\"kafkaconsumer-ap-guangzhou.cls.tencentyun.com:9095\",\"topics\":\"topic1\",\"valueType\":\"json\"}"
   */
  dataConnectorConfig?: string;
  /**
   * @remarks
   * The enabling status. Valid values:
   * - "enabled"
   * - "disabled"
   * 
   * Default value: "enabled".
   * 
   * @example
   * enabled
   */
  dataConnectorStatus?: string;
  /**
   * @remarks
   * The type of the data connector. Valid values:
   * ● "oss"
   * ● "s3"
   * ● "kafka"
   * 
   * This parameter is required.
   * 
   * @example
   * kafka
   */
  dataConnectorType?: string;
  /**
   * @remarks
   * The ID of the destination data source.
   * 
   * This parameter is required.
   * 
   * @example
   * ds-0007ct2j06dmp3e87y2p
   */
  destDataSourceId?: string;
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
   * The project of the destination data source.
   * 
   * This parameter is required.
   * 
   * @example
   * aliyun-cloudsiem-data-173326*******-cn-hangzhou
   */
  logProjectName?: string;
  /**
   * @remarks
   * The region of the destination data source.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  logRegionId?: string;
  /**
   * @remarks
   * The Logstore of the destination data source.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-rds-sqlaudit
   */
  logStoreName?: string;
  /**
   * @remarks
   * The region where the data management center of Threat Analysis is located. You must select the region of the management center based on the region where your assets are located. Valid values:
   * - cn-hangzhou: The assets are located in the Chinese mainland.
   * - ap-southeast-1: The assets are located outside the Chinese mainland.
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
   * 113091674488****
   */
  roleFor?: number;
  /**
   * @remarks
   * The type of the source data source. Examples:
   * - "oss"
   * - "kafka"
   * - "s3"
   * 
   * This parameter is required.
   * 
   * @example
   * oss
   */
  srcDataType?: string;
  static names(): { [key: string]: string } {
    return {
      authConfigId: 'AuthConfigId',
      authConfigProduct: 'AuthConfigProduct',
      authConfigVendor: 'AuthConfigVendor',
      dataConnectorConfig: 'DataConnectorConfig',
      dataConnectorStatus: 'DataConnectorStatus',
      dataConnectorType: 'DataConnectorType',
      destDataSourceId: 'DestDataSourceId',
      lang: 'Lang',
      logProjectName: 'LogProjectName',
      logRegionId: 'LogRegionId',
      logStoreName: 'LogStoreName',
      regionId: 'RegionId',
      roleFor: 'RoleFor',
      srcDataType: 'SrcDataType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authConfigId: 'string',
      authConfigProduct: 'string',
      authConfigVendor: 'string',
      dataConnectorConfig: 'string',
      dataConnectorStatus: 'string',
      dataConnectorType: 'string',
      destDataSourceId: 'string',
      lang: 'string',
      logProjectName: 'string',
      logRegionId: 'string',
      logStoreName: 'string',
      regionId: 'string',
      roleFor: 'number',
      srcDataType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

