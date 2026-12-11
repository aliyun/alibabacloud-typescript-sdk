// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateSatelliteResponseBodySatellite extends $dara.Model {
  /**
   * @remarks
   * The creation time in ISO 8601 format (UTC), accurate to the second.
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
   * The binding token. The format is st- followed by 32 lowercase hexadecimal characters. This token is used to bind the environment agent to a machine. Possession of this token allows you to bind a machine to this environment agent. Keep it secure. After a machine is unbound, you can use the same token to rebind another machine.
   * 
   * @example
   * st-0123456789abcdef0123456789abcdef
   */
  token?: string;
  /**
   * @remarks
   * The last update time in ISO 8601 format (UTC), accurate to the second.
   * 
   * @example
   * 2026-10-14T09:30:00Z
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

export class UpdateSatelliteResponseBody extends $dara.Model {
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
   * The updated environment agent, including the binding token.
   */
  satellite?: UpdateSatelliteResponseBodySatellite;
  static names(): { [key: string]: string } {
    return {
      requestId: 'requestId',
      satellite: 'satellite',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      satellite: UpdateSatelliteResponseBodySatellite,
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

