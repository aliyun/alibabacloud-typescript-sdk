// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetJobCountRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  from?: number;
  status?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  to?: number;
  static names(): { [key: string]: string } {
    return {
      from: 'from',
      status: 'status',
      to: 'to',
    };
  }

  static types(): { [key: string]: any } {
    return {
      from: 'number',
      status: 'string',
      to: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

