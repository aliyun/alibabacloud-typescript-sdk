// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OSSIngestionConfigurationSource extends $dara.Model {
  /**
   * @remarks
   * The advanced parameter settings.
   * 
   * @example
   * {"key": "test"}
   */
  advancedParameters?: { [key: string]: any };
  /**
   * @remarks
   * oss bucket
   * 
   * This parameter is required.
   * 
   * @example
   * ossbucket
   */
  bucket?: string;
  /**
   * @remarks
   * The compression type.
   * 
   * This parameter is required.
   * 
   * @example
   * none
   */
  compressionCodec?: string;
  /**
   * @remarks
   * The encoding type.
   * 
   * This parameter is required.
   * 
   * @example
   * UTF-8
   */
  encoding?: string;
  /**
   * @remarks
   * The files modified before a specific time.
   * 
   * @example
   * 1714360481
   */
  endTime?: number;
  /**
   * @remarks
   * oss endpoint
   * 
   * This parameter is required.
   * 
   * @example
   * oss-cn-hangzhou.aliyuncs.com
   */
  endpoint?: string;
  /**
   * @remarks
   * The format.
   * 
   * This parameter is required.
   * 
   * @example
   * {"type":"Line"}
   */
  format?: { [key: string]: any };
  /**
   * @remarks
   * The interval for checking new files.
   * 
   * This parameter is required.
   * 
   * @example
   * never
   */
  interval?: string;
  /**
   * @remarks
   * The regular expression filter for file paths.
   * 
   * @example
   * .*
   */
  pattern?: string;
  /**
   * @remarks
   * The file path prefix filter.
   * 
   * @example
   * prefix
   */
  prefix?: string;
  /**
   * @remarks
   * The ID of the write processor.
   * 
   * @example
   * ingest-processor-1756802123-953901
   */
  processorId?: string;
  /**
   * @remarks
   * Specifies whether to import archived files.
   * 
   * @example
   * true
   */
  restoreObjectEnabled?: boolean;
  /**
   * @remarks
   * roleArn
   * 
   * @example
   * acs:ram::12345:role/aliyunlogdefaultrole
   */
  roleARN?: string;
  /**
   * @remarks
   * The files modified after a specific time.
   * 
   * @example
   * 1714274081
   */
  startTime?: number;
  /**
   * @remarks
   * Specifies whether to enable contextual query.
   * 
   * @example
   * true
   */
  tagPackId?: boolean;
  /**
   * @remarks
   * The time field to extract.
   * 
   * @example
   * __time__
   */
  timeField?: string;
  /**
   * @remarks
   * The format of the time field.
   * 
   * @example
   * yyyy-MM-dd HH:mm:ss
   */
  timeFormat?: string;
  /**
   * @remarks
   * The regular expression used to extract the time.
   * 
   * @example
   * [0-9]{0,2}\/[0-9a-zA-Z]+\/[0-9:,]+
   */
  timePattern?: string;
  /**
   * @remarks
   * The time zone used for partitioning the time field.
   * 
   * @example
   * GMT+08:00
   */
  timeZone?: string;
  /**
   * @remarks
   * Specifies whether to use the OSS metadata index.
   * 
   * This parameter is required.
   * 
   * @example
   * false
   */
  useMetaIndex?: boolean;
  static names(): { [key: string]: string } {
    return {
      advancedParameters: 'advancedParameters',
      bucket: 'bucket',
      compressionCodec: 'compressionCodec',
      encoding: 'encoding',
      endTime: 'endTime',
      endpoint: 'endpoint',
      format: 'format',
      interval: 'interval',
      pattern: 'pattern',
      prefix: 'prefix',
      processorId: 'processorId',
      restoreObjectEnabled: 'restoreObjectEnabled',
      roleARN: 'roleARN',
      startTime: 'startTime',
      tagPackId: 'tagPackId',
      timeField: 'timeField',
      timeFormat: 'timeFormat',
      timePattern: 'timePattern',
      timeZone: 'timeZone',
      useMetaIndex: 'useMetaIndex',
    };
  }

  static types(): { [key: string]: any } {
    return {
      advancedParameters: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      bucket: 'string',
      compressionCodec: 'string',
      encoding: 'string',
      endTime: 'number',
      endpoint: 'string',
      format: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      interval: 'string',
      pattern: 'string',
      prefix: 'string',
      processorId: 'string',
      restoreObjectEnabled: 'boolean',
      roleARN: 'string',
      startTime: 'number',
      tagPackId: 'boolean',
      timeField: 'string',
      timeFormat: 'string',
      timePattern: 'string',
      timeZone: 'string',
      useMetaIndex: 'boolean',
    };
  }

  validate() {
    if(this.advancedParameters) {
      $dara.Model.validateMap(this.advancedParameters);
    }
    if(this.format) {
      $dara.Model.validateMap(this.format);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

