// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDataConnectorResponseBodyDataConnector extends $dara.Model {
  /**
   * @remarks
   * The ID of the configuration item for the data connector access object in the multi-cloud configuration.
   * 
   * @example
   * cn-smbc-prod-cloudtrail.s3.cn-north-1.amazonaws.com.cn_AKIAX4AUG6AYSJO7FAG4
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
   * The creation time.
   * 
   * @example
   * 1792515606000
   */
  creationTime?: number;
  /**
   * @remarks
   * The configuration information of the data connector.
   * 
   * @example
   * {\"endpoint\":\"csrm-sentinel.s3.cn-north-1.amazonaws.com.cn_AKIARGUYUGSX6A6VUXQJ\",\"bucket\":\"csrm-sentinel\",\"prefix\":\"AliTest/\",\"format\":{\"type\":\"JSON\"},\"encoding\":\"UTF-8\"}
   */
  dataConnectorConfig?: string;
  /**
   * @remarks
   * The ID of the data connector.
   * 
   * @example
   * dc-07423146117d77db266f78bc41f4fd80
   */
  dataConnectorId?: string;
  /**
   * @remarks
   * The name of the data connector.
   * 
   * @example
   * dc-***
   */
  dataConnectorName?: string;
  /**
   * @remarks
   * The enabling status of the data connector.
   * 
   * @example
   * enable
   */
  dataConnectorStatus?: string;
  /**
   * @remarks
   * The type of the data connector.
   * 
   * @example
   * oss
   */
  dataConnectorType?: string;
  /**
   * @remarks
   * The ID of the destination data source. This parameter is required only for synchronization.
   * 
   * @example
   * ds-t3ywipile7gctobaunx0
   */
  destDataSourceId?: string;
  /**
   * @remarks
   * The name of the Simple Log Service project.
   * 
   * @example
   * aliyun-cloudsiem-channel-1371069058301795-cn-shanghai
   */
  logProjectName?: string;
  /**
   * @remarks
   * The log storage region ID.
   * 
   * @example
   * cn-hangzhou
   */
  logRegionId?: string;
  /**
   * @remarks
   * The name of the Simple Log Service Logstore.
   * 
   * @example
   * ls-wecom-crontasklog-prod
   */
  logStoreName?: string;
  /**
   * @remarks
   * The name of the Simple Log Service data import job corresponding to the data connector.
   * 
   * @example
   * 1a2b3c4d5e6f7a8b9c0d1e2f3a4b****
   */
  slsIngestionJobName?: string;
  /**
   * @remarks
   * The status of the Simple Log Service data import job corresponding to the data connector.
   * 
   * @example
   * running
   */
  slsIngestionJobState?: string;
  /**
   * @remarks
   * The type of the source data source.
   * 
   * @example
   * s3
   */
  srcDataType?: string;
  /**
   * @remarks
   * The update time.
   * 
   * @example
   * 1792515606000
   */
  updateTime?: number;
  static names(): { [key: string]: string } {
    return {
      authConfigId: 'AuthConfigId',
      authConfigProduct: 'AuthConfigProduct',
      authConfigVendor: 'AuthConfigVendor',
      creationTime: 'CreationTime',
      dataConnectorConfig: 'DataConnectorConfig',
      dataConnectorId: 'DataConnectorId',
      dataConnectorName: 'DataConnectorName',
      dataConnectorStatus: 'DataConnectorStatus',
      dataConnectorType: 'DataConnectorType',
      destDataSourceId: 'DestDataSourceId',
      logProjectName: 'LogProjectName',
      logRegionId: 'LogRegionId',
      logStoreName: 'LogStoreName',
      slsIngestionJobName: 'SlsIngestionJobName',
      slsIngestionJobState: 'SlsIngestionJobState',
      srcDataType: 'SrcDataType',
      updateTime: 'UpdateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authConfigId: 'string',
      authConfigProduct: 'string',
      authConfigVendor: 'string',
      creationTime: 'number',
      dataConnectorConfig: 'string',
      dataConnectorId: 'string',
      dataConnectorName: 'string',
      dataConnectorStatus: 'string',
      dataConnectorType: 'string',
      destDataSourceId: 'string',
      logProjectName: 'string',
      logRegionId: 'string',
      logStoreName: 'string',
      slsIngestionJobName: 'string',
      slsIngestionJobState: 'string',
      srcDataType: 'string',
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

export class GetDataConnectorResponseBody extends $dara.Model {
  /**
   * @remarks
   * The data connector.
   */
  dataConnector?: GetDataConnectorResponseBodyDataConnector;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 6276D891-*****-55B2-87B9-74D413F7****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      dataConnector: 'DataConnector',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataConnector: GetDataConnectorResponseBodyDataConnector,
      requestId: 'string',
    };
  }

  validate() {
    if(this.dataConnector && typeof (this.dataConnector as any).validate === 'function') {
      (this.dataConnector as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

