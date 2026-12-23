// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetRemoteConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The language of the response message. Set the value to zh for Chinese or en for English. Explicitly specifying this parameter is recommended.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The region where the data management center of Cloud Threat Detection and Response (CTDR) is located. Use cn-hangzhou for the Chinese mainland and ap-southeast-1 for regions outside the Chinese mainland.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The resource query conditions in the format of a JSON object string. When querying oss_buckets, use regionId to specify the OSS region. This parameter can be omitted when querying oss_regions. When querying kafka_topics or s3_buckets, use secretId to specify the ID of the configured credential.
   * 
   * @example
   * {"regionId":"cn-hangzhou"}
   */
  remoteConfigParameter?: string;
  /**
   * @remarks
   * The type of resource to query. For example, set the value to oss_regions to query OSS regions, oss_buckets to query OSS buckets, kafka_topics to query Kafka topics, or s3_buckets to query Amazon S3 buckets.
   * 
   * This parameter is required.
   * 
   * @example
   * oss_buckets
   */
  remoteConfigType?: string;
  /**
   * @remarks
   * The UID of the member account specified when the administrator switches to the member account view.
   * 
   * @example
   * 113091674488****
   */
  roleFor?: number;
  static names(): { [key: string]: string } {
    return {
      lang: 'Lang',
      regionId: 'RegionId',
      remoteConfigParameter: 'RemoteConfigParameter',
      remoteConfigType: 'RemoteConfigType',
      roleFor: 'RoleFor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lang: 'string',
      regionId: 'string',
      remoteConfigParameter: 'string',
      remoteConfigType: 'string',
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

