// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteGymResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the deletion was successful or the target no longer exists. A value of true is returned in both cases.
   * 
   * @example
   * true
   */
  deleted?: boolean;
  /**
   * @remarks
   * The ID of the deleted gym.
   * 
   * @example
   * 550e8400-e29b-41d4-a716-446655440001
   */
  gymId?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 9ACFB10A-1B2C-4D4E-8F6A-7B8C9D0E1F2A
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      deleted: 'deleted',
      gymId: 'gymId',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deleted: 'boolean',
      gymId: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

