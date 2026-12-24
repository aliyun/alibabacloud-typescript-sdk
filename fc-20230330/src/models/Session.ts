// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { JuiceFsConfig } from "./JuiceFsConfig";
import { NASConfig } from "./Nasconfig";
import { CreateSessionNetworkConfig } from "./CreateSessionNetworkConfig";
import { OSSMountConfig } from "./OssmountConfig";
import { PolarFsConfig } from "./PolarFsConfig";


export class Session extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to allow the session to access the Internet.
   */
  allowInternetAccess?: boolean;
  /**
   * @remarks
   * Specifies whether to save only the file system during auto-pause.
   */
  autoPauseFileSystemOnly?: boolean;
  /**
   * @remarks
   * The instance ID of the function associated with the session.
   * 
   * @example
   * c-68999e02-16a1955c-d2a03d1ccs
   */
  containerId?: string;
  /**
   * @remarks
   * The time when the session was created.
   * 
   * @example
   * 2025-04-01T08:15:27Z
   */
  createdTime?: string;
  /**
   * @remarks
   * Specifies whether to disable session ID reuse. Default value: false. A value of false indicates that after a session expires, you can continue to send requests with the same session ID, and the system treats it as a new session and binds it to a new instance. A value of true indicates that the session ID cannot be reused after the session expires.
   * 
   * @example
   * false
   */
  disableSessionIdReuse?: boolean;
  /**
   * @remarks
   * Specifies whether to enable auto-pause for the session.
   */
  enableAutoPause?: boolean;
  /**
   * @remarks
   * Specifies whether to enable auto-resume for the session.
   */
  enableAutoResume?: boolean;
  /**
   * @remarks
   * The name of the function to which the session belongs.
   * 
   * @example
   * functionName1
   */
  functionName?: string;
  /**
   * @remarks
   * The JuiceFS mount configuration.
   */
  juiceFsConfig?: JuiceFsConfig;
  /**
   * @remarks
   * The time when the session was last updated.
   * 
   * @example
   * 2025-04-01T18:15:27Z
   */
  lastModifiedTime?: string;
  /**
   * @remarks
   * The NAS configuration. After this configuration is applied, the instance associated with the session can access specified NAS resources.
   */
  nasConfig?: NASConfig;
  /**
   * @remarks
   * The network configuration of the session.
   */
  network?: CreateSessionNetworkConfig;
  /**
   * @remarks
   * The OSS mount configuration, which allows the associated function instance to access specified OSS resources.
   */
  ossMountConfig?: OSSMountConfig;
  /**
   * @remarks
   * The retention duration for the session in deep hibernation, in seconds. The minimum value is 600. The timing starts each time the session successfully enters deep hibernation. If not configured, this field may not be returned.
   * 
   * @example
   * 600
   */
  pausedExpirationSeconds?: number;
  /**
   * @remarks
   * The PolarFS mount configuration, which allows the associated function instance to access specified PolarFS resources.
   */
  polarFsConfig?: PolarFsConfig;
  /**
   * @remarks
   * The qualifier passed when the session is created. If not specified, the default value LATEST is used.
   * 
   * @example
   * AliasName1
   */
  qualifier?: string;
  /**
   * @remarks
   * The session affinity type.
   * 
   * @example
   * HEADER_FIELD
   */
  sessionAffinityType?: string;
  /**
   * @remarks
   * The unique identifier of the function session.
   * 
   * @example
   * 81f70ae156904eb9b7d43e12f511fe58
   */
  sessionId?: string;
  /**
   * @remarks
   * The idle timeout of the session.
   * 
   * @example
   * 1800
   */
  sessionIdleTimeoutInSeconds?: number;
  /**
   * @remarks
   * The status of the session. Valid values: Active: The session is valid. Expired: The session has expired.
   * 
   * @example
   * Active
   */
  sessionStatus?: string;
  /**
   * @remarks
   * The maximum time-to-live (TTL) of the session.
   * 
   * @example
   * 21600
   */
  sessionTTLInSeconds?: number;
  /**
   * @remarks
   * The retention duration for subsequent user snapshots saved by the session, in seconds. The minimum value is 600. Updating this policy only affects newly created user snapshots and does not modify the expiration time of existing snapshots.
   * 
   * @example
   * 600
   */
  snapshotExpirationSeconds?: number;
  /**
   * @remarks
   * The traffic access token of the session.
   * 
   * @example
   * example-traffic-access-token
   */
  trafficAccessToken?: string;
  static names(): { [key: string]: string } {
    return {
      allowInternetAccess: 'allowInternetAccess',
      autoPauseFileSystemOnly: 'autoPauseFileSystemOnly',
      containerId: 'containerId',
      createdTime: 'createdTime',
      disableSessionIdReuse: 'disableSessionIdReuse',
      enableAutoPause: 'enableAutoPause',
      enableAutoResume: 'enableAutoResume',
      functionName: 'functionName',
      juiceFsConfig: 'juiceFsConfig',
      lastModifiedTime: 'lastModifiedTime',
      nasConfig: 'nasConfig',
      network: 'network',
      ossMountConfig: 'ossMountConfig',
      pausedExpirationSeconds: 'pausedExpirationSeconds',
      polarFsConfig: 'polarFsConfig',
      qualifier: 'qualifier',
      sessionAffinityType: 'sessionAffinityType',
      sessionId: 'sessionId',
      sessionIdleTimeoutInSeconds: 'sessionIdleTimeoutInSeconds',
      sessionStatus: 'sessionStatus',
      sessionTTLInSeconds: 'sessionTTLInSeconds',
      snapshotExpirationSeconds: 'snapshotExpirationSeconds',
      trafficAccessToken: 'trafficAccessToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allowInternetAccess: 'boolean',
      autoPauseFileSystemOnly: 'boolean',
      containerId: 'string',
      createdTime: 'string',
      disableSessionIdReuse: 'boolean',
      enableAutoPause: 'boolean',
      enableAutoResume: 'boolean',
      functionName: 'string',
      juiceFsConfig: JuiceFsConfig,
      lastModifiedTime: 'string',
      nasConfig: NASConfig,
      network: CreateSessionNetworkConfig,
      ossMountConfig: OSSMountConfig,
      pausedExpirationSeconds: 'number',
      polarFsConfig: PolarFsConfig,
      qualifier: 'string',
      sessionAffinityType: 'string',
      sessionId: 'string',
      sessionIdleTimeoutInSeconds: 'number',
      sessionStatus: 'string',
      sessionTTLInSeconds: 'number',
      snapshotExpirationSeconds: 'number',
      trafficAccessToken: 'string',
    };
  }

  validate() {
    if(this.juiceFsConfig && typeof (this.juiceFsConfig as any).validate === 'function') {
      (this.juiceFsConfig as any).validate();
    }
    if(this.nasConfig && typeof (this.nasConfig as any).validate === 'function') {
      (this.nasConfig as any).validate();
    }
    if(this.network && typeof (this.network as any).validate === 'function') {
      (this.network as any).validate();
    }
    if(this.ossMountConfig && typeof (this.ossMountConfig as any).validate === 'function') {
      (this.ossMountConfig as any).validate();
    }
    if(this.polarFsConfig && typeof (this.polarFsConfig as any).validate === 'function') {
      (this.polarFsConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

