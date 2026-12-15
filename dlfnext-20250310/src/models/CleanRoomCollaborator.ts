// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CleanRoomCollaborator extends $dara.Model {
  /**
   * @remarks
   * The unique alias of the participant in the Clean Room, which also serves as the database prefix for referencing assets in analytical SQL statements (<participant alias>.<asset alias>).
   * 
   * @example
   * partner_a
   */
  alias?: string;
  /**
   * @remarks
   * The time when the participant record was created. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1735689600000
   */
  createdAt?: number;
  /**
   * @remarks
   * The ARN of the caller principal that invited or added the participant.
   * 
   * @example
   * acs:ram::1234567890123456:root
   */
  createdBy?: string;
  /**
   * @remarks
   * The role of the participant. Valid values:
   * - CREATOR: The creator.
   * - COLLABORATOR: The collaborator.
   * 
   * @example
   * COLLABORATOR
   */
  role?: string;
  /**
   * @remarks
   * The current join status of the participant. Valid values:
   * - INVITED: The participant is invited and pending to join.
   * - JOINED: The participant has joined.
   * 
   * @example
   * JOINED
   */
  status?: string;
  /**
   * @remarks
   * The ID of the Alibaba Cloud account to which the participant belongs.
   * 
   * @example
   * 1234567890123456
   */
  tenantId?: number;
  /**
   * @remarks
   * The time when the participant status was last updated. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1735693200000
   */
  updatedAt?: number;
  /**
   * @remarks
   * The ARN of the caller principal that last updated the participant record.
   * 
   * @example
   * acs:ram::9876543210987654:root
   */
  updatedBy?: string;
  static names(): { [key: string]: string } {
    return {
      alias: 'alias',
      createdAt: 'createdAt',
      createdBy: 'createdBy',
      role: 'role',
      status: 'status',
      tenantId: 'tenantId',
      updatedAt: 'updatedAt',
      updatedBy: 'updatedBy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alias: 'string',
      createdAt: 'number',
      createdBy: 'string',
      role: 'string',
      status: 'string',
      tenantId: 'number',
      updatedAt: 'number',
      updatedBy: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

