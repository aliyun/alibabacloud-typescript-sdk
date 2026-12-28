// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DataAgentApplicationLastRequest extends $dara.Model {
  /**
   * @example
   * RESTART
   */
  action?: string;
  /**
   * @example
   * SCRIPT_EXIT_FAILED
   */
  errorCode?: string;
  /**
   * @example
   * stage=script, exitCode=2
   */
  errorMessage?: string;
  static names(): { [key: string]: string } {
    return {
      action: 'Action',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
      errorCode: 'string',
      errorMessage: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DataAgentApplication extends $dara.Model {
  /**
   * @example
   * avgwuxxxxxxxxhldt7el9
   */
  agentId?: string;
  /**
   * @example
   * ac6izw6xxxxxxxxxxx3ulya0d
   */
  appId?: string;
  /**
   * @example
   * test-app-name
   */
  appName?: string;
  /**
   * @example
   * https://abc123.app.pre.datapaw-app.cloud
   */
  appUrl?: string;
  /**
   * @example
   * {}
   */
  applicationExtraInfo?: string;
  /**
   * @example
   * 6
   */
  applicationRevision?: number;
  /**
   * @example
   * SCRIPT_EXIT_FAILED
   */
  availabilityErrorCode?: string;
  /**
   * @example
   * stage=script, exitCode=2
   */
  availabilityErrorMessage?: string;
  /**
   * @example
   * test-name
   */
  creatorName?: string;
  /**
   * @example
   * 30031588888885853
   */
  creatorUid?: string;
  /**
   * @example
   * this is a test application
   */
  description?: string;
  /**
   * @example
   * 2026-09-12T10:40:12.000+00:00
   */
  gmtCreated?: string;
  /**
   * @example
   * 2026-09-12T10:40:12.000+00:00
   */
  gmtModified?: string;
  lastRequest?: DataAgentApplicationLastRequest;
  /**
   * @example
   * 1673828888852166
   */
  mainUid?: string;
  /**
   * @example
   * single
   */
  networkMode?: string;
  /**
   * @example
   * false
   */
  observationStale?: boolean;
  /**
   * @example
   * false
   */
  publicAccessEnabled?: boolean;
  /**
   * @example
   * true
   */
  ready?: boolean;
  /**
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @example
   * sg-example
   */
  securityGroupId?: string;
  /**
   * @example
   * axc3lsxxxxxxxxxdapwe
   */
  sessionId?: string;
  /**
   * @example
   * REGISTERED
   */
  status?: string;
  /**
   * @example
   * vsw-example
   */
  vSwitchId?: string;
  /**
   * @example
   * 1
   */
  versionNo?: string;
  /**
   * @example
   * vpc-example
   */
  vpcId?: string;
  /**
   * @example
   * 3700inkdc2y7zs0r37m5pika6
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      agentId: 'AgentId',
      appId: 'AppId',
      appName: 'AppName',
      appUrl: 'AppUrl',
      applicationExtraInfo: 'ApplicationExtraInfo',
      applicationRevision: 'ApplicationRevision',
      availabilityErrorCode: 'AvailabilityErrorCode',
      availabilityErrorMessage: 'AvailabilityErrorMessage',
      creatorName: 'CreatorName',
      creatorUid: 'CreatorUid',
      description: 'Description',
      gmtCreated: 'GmtCreated',
      gmtModified: 'GmtModified',
      lastRequest: 'LastRequest',
      mainUid: 'MainUid',
      networkMode: 'NetworkMode',
      observationStale: 'ObservationStale',
      publicAccessEnabled: 'PublicAccessEnabled',
      ready: 'Ready',
      region: 'Region',
      securityGroupId: 'SecurityGroupId',
      sessionId: 'SessionId',
      status: 'Status',
      vSwitchId: 'VSwitchId',
      versionNo: 'VersionNo',
      vpcId: 'VpcId',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentId: 'string',
      appId: 'string',
      appName: 'string',
      appUrl: 'string',
      applicationExtraInfo: 'string',
      applicationRevision: 'number',
      availabilityErrorCode: 'string',
      availabilityErrorMessage: 'string',
      creatorName: 'string',
      creatorUid: 'string',
      description: 'string',
      gmtCreated: 'string',
      gmtModified: 'string',
      lastRequest: DataAgentApplicationLastRequest,
      mainUid: 'string',
      networkMode: 'string',
      observationStale: 'boolean',
      publicAccessEnabled: 'boolean',
      ready: 'boolean',
      region: 'string',
      securityGroupId: 'string',
      sessionId: 'string',
      status: 'string',
      vSwitchId: 'string',
      versionNo: 'string',
      vpcId: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    if(this.lastRequest && typeof (this.lastRequest as any).validate === 'function') {
      (this.lastRequest as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

