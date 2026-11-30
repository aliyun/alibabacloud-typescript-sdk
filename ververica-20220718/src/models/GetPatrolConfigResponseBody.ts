// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetPatrolConfigResponseBodyDataScopeConfig extends $dara.Model {
  /**
   * @remarks
   * The list of deployment IDs. This parameter is valid only when the scopeType parameter is set to DEPLOYMENTS.
   */
  deploymentIds?: string[];
  /**
   * @remarks
   * The tag mapping. This parameter is valid only when the scopeType parameter is set to TAGS. The key is the tag name, and the value is a list of tag values.
   * 
   * @example
   * {"environment":["production"]}
   */
  tags?: { [key: string]: string[] };
  static names(): { [key: string]: string } {
    return {
      deploymentIds: 'deploymentIds',
      tags: 'tags',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deploymentIds: { 'type': 'array', 'itemType': 'string' },
      tags: { 'type': 'map', 'keyType': 'string', 'valueType': { 'type': 'array', 'itemType': 'string' } },
    };
  }

  validate() {
    if(Array.isArray(this.deploymentIds)) {
      $dara.Model.validateArray(this.deploymentIds);
    }
    if(this.tags) {
      $dara.Model.validateMap(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetPatrolConfigResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The time when the configuration was created. The value is a timestamp in milliseconds.
   * 
   * @example
   * 1756200000000
   */
  configCreatedAt?: number;
  /**
   * @remarks
   * The time when the configuration was updated. The value is a timestamp in milliseconds.
   * 
   * @example
   * 1756250000000
   */
  configUpdatedAt?: number;
  /**
   * @remarks
   * The cron expression that defines the inspection schedule.
   * 
   * @example
   * 0 2 * * *
   */
  cron?: string;
  /**
   * @remarks
   * Indicates whether the inspection is enabled.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The project name.
   * 
   * @example
   * default-namespace
   */
  namespace?: string;
  /**
   * @remarks
   * The next inspection time. The value is a timestamp in milliseconds.
   * 
   * @example
   * 1756260000000
   */
  nextPatrolAt?: number;
  /**
   * @remarks
   * The inspection scope configuration.
   */
  scopeConfig?: GetPatrolConfigResponseBodyDataScopeConfig;
  /**
   * @remarks
   * The inspection scope type. Valid values:
   * - ALL: Inspects all deployments.
   * - TAGS: Filters deployments by tag.
   * - DEPLOYMENTS: Inspects specified deployments.
   * 
   * @example
   * ALL
   */
  scopeType?: string;
  /**
   * @remarks
   * The time zone.
   * 
   * @example
   * Asia/Shanghai
   */
  timezone?: string;
  /**
   * @remarks
   * The workspace ID.
   * 
   * @example
   * edcef******b4f
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      configCreatedAt: 'configCreatedAt',
      configUpdatedAt: 'configUpdatedAt',
      cron: 'cron',
      enabled: 'enabled',
      namespace: 'namespace',
      nextPatrolAt: 'nextPatrolAt',
      scopeConfig: 'scopeConfig',
      scopeType: 'scopeType',
      timezone: 'timezone',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configCreatedAt: 'number',
      configUpdatedAt: 'number',
      cron: 'string',
      enabled: 'boolean',
      namespace: 'string',
      nextPatrolAt: 'number',
      scopeConfig: GetPatrolConfigResponseBodyDataScopeConfig,
      scopeType: 'string',
      timezone: 'string',
      workspace: 'string',
    };
  }

  validate() {
    if(this.scopeConfig && typeof (this.scopeConfig as any).validate === 'function') {
      (this.scopeConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetPatrolConfigResponseBody extends $dara.Model {
  /**
   * @remarks
   * The inspection configuration data.
   */
  data?: GetPatrolConfigResponseBodyData;
  /**
   * @remarks
   * The error code. This parameter is not empty when the success parameter is false, and is empty when the success parameter is true.
   * 
   * @example
   * ""
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message. This parameter is not empty when the success parameter is false, and is empty when the success parameter is true.
   * 
   * @example
   * ""
   */
  errorMessage?: string;
  /**
   * @remarks
   * The HTTP status code. The value is fixed to 200. The success parameter indicates whether the request is successful.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * CBC799F0-AS7S-1D30-8A4F-882ED4DD****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMessage: 'errorMessage',
      httpCode: 'httpCode',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetPatrolConfigResponseBodyData,
      errorCode: 'string',
      errorMessage: 'string',
      httpCode: 'number',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

