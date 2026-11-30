// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSnapshotRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the team to which the snapshot belongs. This parameter is required. If this parameter is not specified, the API returns a 400 error.
   * 
   * @example
   * team-0123456789abcdef
   */
  teamID?: string;
  static names(): { [key: string]: string } {
    return {
      teamID: 'teamID',
    };
  }

  static types(): { [key: string]: any } {
    return {
      teamID: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

