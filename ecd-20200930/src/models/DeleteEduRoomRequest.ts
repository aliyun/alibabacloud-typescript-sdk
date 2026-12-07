// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteEduRoomRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the classroom to delete.
   * 
   * This parameter is required.
   * 
   * @example
   * er-0bzwt****
   */
  eduRoomId?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      eduRoomId: 'EduRoomId',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eduRoomId: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

