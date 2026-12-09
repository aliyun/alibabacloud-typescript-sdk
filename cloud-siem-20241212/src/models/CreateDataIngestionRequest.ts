// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDataIngestionRequest extends $dara.Model {
  /**
   * @remarks
   * The number of associated security capabilities.
   * 
   * @example
   * 10
   */
  capacityCount?: number;
  /**
   * @remarks
   * The data ingestion mode. Valid values:
   * - realtime
   * - scan
   * 
   * @example
   * realtime
   */
  dataIngestionMode?: string;
  /**
   * @remarks
   * The status code of the data ingestion exception.
   * 
   * @example
   * UserUnauthorized
   */
  dataIngestionStateCode?: string;
  /**
   * @remarks
   * The data ingestion type. Valid values:
   * - preset
   * - custom
   * 
   * @example
   * custom
   */
  dataIngestionType?: string;
  /**
   * @remarks
   * Specifies whether the data source can be edited.
   * 
   * @example
   * true
   */
  dataSourceEditable?: boolean;
  /**
   * @remarks
   * The ID of the data source.
   * Note: This parameter is actually required. If you do not specify this parameter, the API returns a 400 error: \"The specified DataSourceId is invalid.\".
   * Before calling this operation, you must call the CreateDataSource operation to create a data source and obtain the data source ID.
   * For custom ingestion, you can only select non-central data sources. If you select a central data source, the operation returns an error indicating that the data source origin is invalid.
   * 
   * @example
   * ds-3g6lyf4eonngyohaq7tr
   */
  dataSourceId?: string;
  /**
   * @remarks
   * The language of the response message. Valid values:
   * - **zh** (default): Chinese.
   * - **en**: English.
   * Note: This parameter is actually required. If you do not specify this parameter, the API returns a 400 error: \"The specified Lang can not be empty.\".
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * Specifies whether the normalization rule can be edited.
   * 
   * @example
   * true
   */
  normalizationRuleEditable?: boolean;
  /**
   * @remarks
   * The ID of the normalization rule.
   * Before calling this operation, you must call the CreateNormalizationRule operation to create a normalization rule and obtain the normalization rule ID.
   * 
   * @example
   * nr-hdmady54piigkjfv17yp
   */
  normalizationRuleId?: string;
  /**
   * @remarks
   * The ID of the product.
   * 
   * @example
   * alibaba_cloud_sas
   */
  productId?: string;
  /**
   * @remarks
   * The location of the data management center for threat analysis. You must select the location of the management center based on the region where your assets reside. Valid values:
   * - cn-hangzhou: Assets are located in the Chinese mainland.
   * - ap-southeast-1: Assets are located in regions outside the Chinese mainland.
   * - cn-shanghai: The actual valid value. RegionId represents the concept of the management center location, which is a different dimension from the API endpoint region (cn-shanghai).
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
  /**
   * @remarks
   * The ID of the data source in scan mode.
   * 
   * @example
   * ds-014frtpy28m5ct2eoyo1
   */
  scanDataSourceId?: string;
  /**
   * @remarks
   * The ID of the stream job.
   * 
   * @example
   * 802c0129b6cfd50861d4b25deea29afb
   */
  streamJobId?: string;
  /**
   * @remarks
   * The update time. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1733269771123
   */
  updateTime?: number;
  static names(): { [key: string]: string } {
    return {
      capacityCount: 'CapacityCount',
      dataIngestionMode: 'DataIngestionMode',
      dataIngestionStateCode: 'DataIngestionStateCode',
      dataIngestionType: 'DataIngestionType',
      dataSourceEditable: 'DataSourceEditable',
      dataSourceId: 'DataSourceId',
      lang: 'Lang',
      normalizationRuleEditable: 'NormalizationRuleEditable',
      normalizationRuleId: 'NormalizationRuleId',
      productId: 'ProductId',
      regionId: 'RegionId',
      roleFor: 'RoleFor',
      scanDataSourceId: 'ScanDataSourceId',
      streamJobId: 'StreamJobId',
      updateTime: 'UpdateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      capacityCount: 'number',
      dataIngestionMode: 'string',
      dataIngestionStateCode: 'string',
      dataIngestionType: 'string',
      dataSourceEditable: 'boolean',
      dataSourceId: 'string',
      lang: 'string',
      normalizationRuleEditable: 'boolean',
      normalizationRuleId: 'string',
      productId: 'string',
      regionId: 'string',
      roleFor: 'number',
      scanDataSourceId: 'string',
      streamJobId: 'string',
      updateTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

