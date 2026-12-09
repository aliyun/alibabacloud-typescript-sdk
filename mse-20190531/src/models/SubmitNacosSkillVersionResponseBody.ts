// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitNacosSkillVersionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The skill version identifier returned for this submission.
   * 
   * @example
   * 0.0.2
   */
  data?: string;
  /**
   * @remarks
   * The unique identifier of the request, used for troubleshooting.
   * 
   * @example
   * 01A21B08-0DD9-56B1-8946-3A0BB16A113E
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: 'string',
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

