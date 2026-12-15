// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OSSExportConfigurationSink extends $dara.Model {
  /**
   * @remarks
   * OSS Bucket
   * 
   * This parameter is required.
   * 
   * @example
   * my-bucket
   */
  bucket?: string;
  /**
   * @remarks
   * The shipping interval. Valid values: 300 to 900. Unit: seconds.
   * 
   * @example
   * 300
   */
  bufferInterval?: number;
  /**
   * @remarks
   * The size of the shipped object. Valid values: 5 to 256. Unit: MB.
   * 
   * @example
   * 256
   */
  bufferSize?: number;
  /**
   * @remarks
   * The compression type. Four compression types are supported: snappy, gzip, zstd, and none.
   * 
   * @example
   * snappy
   */
  compressionType?: string;
  /**
   * @remarks
   * The content details of the OSS object. Note: The value of this parameter is in JSON format and must be updated based on the value of the contentType parameter.
   * 
   * @example
   * {"null":"-","header":false,"lineFeed":"\n","quote":"","delimiter":",","columns":["a","b","c","d"]}
   */
  contentDetail?: { [key: string]: any };
  /**
   * @remarks
   * The storage format of the OSS object. Four formats are supported: json, parquet, csv, and orc.
   * 
   * @example
   * csv
   */
  contentType?: string;
  /**
   * @remarks
   * The delayed shipping time.
   * > - This field is deprecated.
   * 
   * @example
   * 123
   * 
   * @deprecated
   */
  delaySec?: number;
  /**
   * @remarks
   * The delayed shipping time. The specified time cannot exceed the data retention period of the destination Logstore.
   * 
   * @example
   * 900
   */
  delaySeconds?: number;
  /**
   * @remarks
   * Specifies whether to enable dynamic partitioning. This parameter takes effect only for OSS data shipping.
   * 
   * @example
   * service=${service}/%Y/%m/%d/%H/%M
   */
  enableDynamicPartition?: boolean;
  /**
   * @remarks
   * - The OSS endpoint. Only internal OSS endpoints in the same region are supported. For more information, see [OSS regions and endpoints](https://help.aliyun.com/document_detail/31837.html). The value format is `http://+OSS endpoint`.
   * - The OSS-HDFS endpoint. Only internal OSS-HDFS endpoints in the same region are supported.
   * 
   * This parameter is required.
   * 
   * @example
   * https://oss-cn-hangzhou-internal.aliyuncs.com
   */
  endpoint?: string;
  /**
   * @remarks
   * The directory for failed data. This parameter takes effect only for OSS data shipping.
   * 
   * @example
   * error/{errorType}/
   */
  errorOutputPrefix?: string;
  /**
   * @remarks
   * The partition format. For more information, see [Partition format](https://help.aliyun.com/document_detail/371934.html).
   * 
   * This parameter is required.
   * 
   * @example
   * %Y/%m/%d/%H/%M
   */
  pathFormat?: string;
  /**
   * @remarks
   * The type of the partition format.
   * 
   * This parameter is required.
   * 
   * @example
   * time
   */
  pathFormatType?: string;
  /**
   * @remarks
   * The prefix of the OSS object.
   * 
   * @example
   * prefix-demo/
   */
  prefix?: string;
  /**
   * @remarks
   * The ARN of the RAM role used to write data to OSS. Specify the ARN of your RAM role.
   * 
   * This parameter is required.
   * 
   * @example
   * acs:ram::1234567890:role/aliyunlogdefaultrole
   */
  roleArn?: string;
  /**
   * @remarks
   * The suffix of the OSS object.
   * 
   * @example
   * .json
   */
  suffix?: string;
  /**
   * @remarks
   * The time zone. For more information, see [Time zone list](https://help.aliyun.com/document_detail/375323.html).
   * 
   * @example
   * +0800
   */
  timeZone?: string;
  static names(): { [key: string]: string } {
    return {
      bucket: 'bucket',
      bufferInterval: 'bufferInterval',
      bufferSize: 'bufferSize',
      compressionType: 'compressionType',
      contentDetail: 'contentDetail',
      contentType: 'contentType',
      delaySec: 'delaySec',
      delaySeconds: 'delaySeconds',
      enableDynamicPartition: 'enableDynamicPartition',
      endpoint: 'endpoint',
      errorOutputPrefix: 'errorOutputPrefix',
      pathFormat: 'pathFormat',
      pathFormatType: 'pathFormatType',
      prefix: 'prefix',
      roleArn: 'roleArn',
      suffix: 'suffix',
      timeZone: 'timeZone',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucket: 'string',
      bufferInterval: 'number',
      bufferSize: 'number',
      compressionType: 'string',
      contentDetail: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      contentType: 'string',
      delaySec: 'number',
      delaySeconds: 'number',
      enableDynamicPartition: 'boolean',
      endpoint: 'string',
      errorOutputPrefix: 'string',
      pathFormat: 'string',
      pathFormatType: 'string',
      prefix: 'string',
      roleArn: 'string',
      suffix: 'string',
      timeZone: 'string',
    };
  }

  validate() {
    if(this.contentDetail) {
      $dara.Model.validateMap(this.contentDetail);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class OSSExportConfiguration extends $dara.Model {
  /**
   * @remarks
   * The start time of the time range. If the value is set to 1, the shipping starts from the first entry of data in the Logstore.
   * 
   * @example
   * 1718380800
   */
  fromTime?: number;
  /**
   * @remarks
   * The name of the Logstore.
   * 
   * @example
   * my-logstore
   */
  logstore?: string;
  /**
   * @remarks
   * The ARN of the RAM role used to read Simple Log Service data. Specify the ARN of your RAM role.
   * 
   * @example
   * acs:ram::1234567890:role/aliyunlogdefaultrole
   */
  roleArn?: string;
  /**
   * @remarks
   * The configuration for shipping data to OSS.
   */
  sink?: OSSExportConfigurationSink;
  /**
   * @remarks
   * Specifies whether to use secure transport.
   * 
   * @example
   * true
   */
  sourceSecureTransport?: boolean;
  /**
   * @remarks
   * The end time of the time range. If the value is set to 0, the task runs continuously until it is manually stopped.
   * 
   * @example
   * 1718380800
   */
  toTime?: number;
  static names(): { [key: string]: string } {
    return {
      fromTime: 'fromTime',
      logstore: 'logstore',
      roleArn: 'roleArn',
      sink: 'sink',
      sourceSecureTransport: 'sourceSecureTransport',
      toTime: 'toTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fromTime: 'number',
      logstore: 'string',
      roleArn: 'string',
      sink: OSSExportConfigurationSink,
      sourceSecureTransport: 'boolean',
      toTime: 'number',
    };
  }

  validate() {
    if(this.sink && typeof (this.sink as any).validate === 'function') {
      (this.sink as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

