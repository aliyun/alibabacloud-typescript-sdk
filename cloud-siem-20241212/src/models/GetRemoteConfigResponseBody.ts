// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetRemoteConfigResponseBodyRemoteConfig extends $dara.Model {
  /**
   * @remarks
   * The resource query conditions specified in the request, in the format of a JSON object string.
   * 
   * @example
   * {"regionId":"cn-hangzhou"}
   */
  remoteConfigParameter?: string;
  /**
   * @remarks
   * The JSON string of the query result. The content depends on the resource type. For example, when you query oss_buckets, an array of bucket names is returned.
   * 
   * @example
   * ["example-bucket-a","example-bucket-b"]
   */
  remoteConfigResult?: string;
  /**
   * @remarks
   * The type of resource queried in this request.
   * 
   * @example
   * oss_buckets
   */
  remoteConfigType?: string;
  static names(): { [key: string]: string } {
    return {
      remoteConfigParameter: 'RemoteConfigParameter',
      remoteConfigResult: 'RemoteConfigResult',
      remoteConfigType: 'RemoteConfigType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      remoteConfigParameter: 'string',
      remoteConfigResult: 'string',
      remoteConfigType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetRemoteConfigResponseBody extends $dara.Model {
  /**
   * @remarks
   * The resource type, query conditions, and query results.
   */
  remoteConfig?: GetRemoteConfigResponseBodyRemoteConfig;
  /**
   * @remarks
   * The unique identifier of the request, which can be used for troubleshooting.
   * 
   * @example
   * 4A15D31E-B38B-5F7F-8DC0-1C74408875AA
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      remoteConfig: 'RemoteConfig',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      remoteConfig: GetRemoteConfigResponseBodyRemoteConfig,
      requestId: 'string',
    };
  }

  validate() {
    if(this.remoteConfig && typeof (this.remoteConfig as any).validate === 'function') {
      (this.remoteConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

