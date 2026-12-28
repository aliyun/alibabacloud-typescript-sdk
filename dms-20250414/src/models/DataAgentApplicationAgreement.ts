// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DataAgentApplicationAgreement extends $dara.Model {
  /**
   * @example
   * 2036-11-23T08:00:00Z
   */
  expiresAt?: string;
  /**
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @example
   * 2026-11-23T08:00:00Z
   */
  signedAt?: string;
  /**
   * @example
   * SIGNED
   */
  status?: string;
  /**
   * @example
   * 62q1xxxxxxxxxxxxxxxxxxx0
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      expiresAt: 'ExpiresAt',
      regionId: 'RegionId',
      signedAt: 'SignedAt',
      status: 'Status',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expiresAt: 'string',
      regionId: 'string',
      signedAt: 'string',
      status: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

