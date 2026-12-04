// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class VerifyIntelligentCaptchaRequest extends $dara.Model {
  /**
   * @remarks
   * The verification parameter passed from the client.
   * 
   * @example
   * dsjidsjidsjkds*djsjdiskds
   */
  captchaVerifyParam?: string;
  /**
   * @remarks
   * The scene ID.
   * 
   * @example
   * abcdefgh
   */
  sceneId?: string;
  static names(): { [key: string]: string } {
    return {
      captchaVerifyParam: 'CaptchaVerifyParam',
      sceneId: 'SceneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      captchaVerifyParam: 'string',
      sceneId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

