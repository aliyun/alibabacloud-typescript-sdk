// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSatelliteResponseBodySatellite extends $dara.Model {
  /**
   * @remarks
   * The creation time. The time is in ISO 8601 format (UTC) and accurate to seconds.
   * 
   * @example
   * 2026-10-13T08:00:00Z
   */
  createTime?: string;
  /**
   * @remarks
   * The description of the environment agent. If not set, this field is an empty string.
   * 
   * @example
   * Environment agent in the production network
   */
  description?: string;
  /**
   * @remarks
   * The ID of the environment agent (Satellite).
   * 
   * @example
   * sat-0123456789abcdef
   */
  satelliteId?: string;
  /**
   * @remarks
   * The name of the environment agent.
   * 
   * @example
   * prod-network
   */
  satelliteName?: string;
  /**
   * @remarks
   * The binding token. The token is in the format of st- followed by 32 lowercase hexadecimal characters. It is used to bind an environment agent to a machine. Anyone with this token can bind a machine to this environment agent, so keep it secure. After a machine is unbound, you can use the same token to bind a new machine.
   * 
   * @example
   * st-0123456789abcdef0123456789abcdef
   */
  token?: string;
  /**
   * @remarks
   * The last update time. The time is in ISO 8601 format (UTC) and accurate to seconds.
   * 
   * @example
   * 2026-10-13T08:00:00Z
   */
  updateTime?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'createTime',
      description: 'description',
      satelliteId: 'satelliteId',
      satelliteName: 'satelliteName',
      token: 'token',
      updateTime: 'updateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      description: 'string',
      satelliteId: 'string',
      satelliteName: 'string',
      token: 'string',
      updateTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSatelliteResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0E5B3C2A-1D4F-4A6B-8C9D-7E1F2A3B4C5D
   */
  requestId?: string;
  /**
   * @remarks
   * The detailed information about the environment agent, including the binding token.
   */
  satellite?: GetSatelliteResponseBodySatellite;
  static names(): { [key: string]: string } {
    return {
      requestId: 'requestId',
      satellite: 'satellite',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      satellite: GetSatelliteResponseBodySatellite,
    };
  }

  validate() {
    if(this.satellite && typeof (this.satellite as any).validate === 'function') {
      (this.satellite as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

