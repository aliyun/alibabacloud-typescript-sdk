// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GCSIngestionConfigurationSource extends $dara.Model {
  /**
   * @remarks
   * gcs AccessKey ID
   * 
   * This parameter is required.
   * 
   * @example
   * GOxxxxxxxxxxxxxxxxxxxxY4
   */
  accessKeyId?: string;
  /**
   * @remarks
   * gcs AccessKey Secret
   * 
   * This parameter is required.
   * 
   * @example
   * 4WgxxxxxxxxxxxxxxxxxxxxxxxxxxxxxY9SKycWj
   */
  accessKeySecret?: string;
  /**
   * @remarks
   * The advanced parameter settings.
   * 
   * @example
   * {"test1": "xxxxx"}
   */
  advancedParameters?: { [key: string]: any };
  /**
   * @remarks
   * gcs bucket
   * 
   * This parameter is required.
   * 
   * @example
   * gcsbucket
   */
  bucket?: string;
  /**
   * @remarks
   * The compression type. Valid values: none, snappy, and gzip.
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
   * The Google Cloud Storage (GCS) endpoint.
   * 
   * - By default, the global endpoint https://storage.googleapis.com is used. Enter a custom endpoint if you have special requirements.
   * 
   * @example
   * https://storage.googleapis.com
   */
  endpoint?: string;
  /**
   * @remarks
   * The format.
   * 
   * This parameter is required.
   * 
   * @example
   * {
   * 	"type": "Line"
   * }
   */
  format?: { [key: string]: any };
  /**
   * @remarks
   * The interval for checking new files.
   * 
   * This parameter is required.
   * 
   * @example
   * 5m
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
   * The prefix filter for file paths.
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
   * ingest-processor-17568xxxxx-xxxxx1
   */
  processorId?: string;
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
   * The configuration to enable contextual query.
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
   * The regular expression for time extraction.
   * 
   * @example
   * [0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}:[0-9]{2}
   */
  timePattern?: string;
  /**
   * @remarks
   * The time zone of the time field.
   * 
   * @example
   * GMT+08:00
   */
  timeZone?: string;
  static names(): { [key: string]: string } {
    return {
      accessKeyId: 'accessKeyId',
      accessKeySecret: 'accessKeySecret',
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
      startTime: 'startTime',
      tagPackId: 'tagPackId',
      timeField: 'timeField',
      timeFormat: 'timeFormat',
      timePattern: 'timePattern',
      timeZone: 'timeZone',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessKeyId: 'string',
      accessKeySecret: 'string',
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
      startTime: 'number',
      tagPackId: 'boolean',
      timeField: 'string',
      timeFormat: 'string',
      timePattern: 'string',
      timeZone: 'string',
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

