// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePageSettingResponseBody extends $dara.Model {
  /**
   * @remarks
   * The failure reasons.
   * 
   * @example
   * {
   *             "1": "Verification passed",
   *             "2": "Verification failed. Reason: Real-name verification failed.",
   *             "3": "Verification failed. Possible reasons: 1. The ID card photo is blurry or the lighting makes the text unrecognizable; 2. The information in the ID card photo does not match the name of the ID card being verified; 3. The submitted photo is not an ID card photo.",
   *             "4": "Verification failed. Possible reasons: 1. The ID card photo is blurry or the lighting makes the text unrecognizable; 2. The information in the ID card photo does not match the ID number being verified; 3. The submitted photo is not an ID card photo.",
   *             "5": "Verification failed. Possible reason: The ID card has expired or is about to expire.",
   *             "6": "Verification failed. Possible reason: The face does not match the photo on the ID card.",
   *             "7": "Verification failed. Possible reason: The face does not match the photo from the public security database.",
   *             "8": "Verification failed. Possible reasons: 1. The submitted photo is not the original photo of the ID card; 2. No valid ID card photo is submitted.",
   *             "9": "Verification failed. Possible reason: The operation is not performed by the account owner.",
   *             "10": "Verification failed. Possible reason: The operation is not performed by the same person.",
   *             "11": "Verification failed. Possible reasons: 1. The photo from the public security database is missing; 2. The photo format from the public security database is incorrect; 3. No face is detected in the photo from the public security database.",
   *             "12": "Verification failed. Possible reason: The public security database is abnormal and comparison cannot be performed."
   *         }
   */
  failReasons?: { [key: string]: any };
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * C58A8581-6A5B-55F1-B2EF-1CEAC97DA181
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      failReasons: 'FailReasons',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      failReasons: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      requestId: 'string',
    };
  }

  validate() {
    if(this.failReasons) {
      $dara.Model.validateMap(this.failReasons);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

