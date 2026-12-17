// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteMediaConvertTemplateGroupResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of transcoding template IDs in the request that do not belong to the transcoding template group. This parameter is returned only when templates are deleted one by one (ForceDelGroup=false) and invalid template IDs exist.
   */
  nonExistTranscodeTemplateIds?: string[];
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 25818875-5F78-4AF6-D7393642CA58****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      nonExistTranscodeTemplateIds: 'NonExistTranscodeTemplateIds',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nonExistTranscodeTemplateIds: { 'type': 'array', 'itemType': 'string' },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.nonExistTranscodeTemplateIds)) {
      $dara.Model.validateArray(this.nonExistTranscodeTemplateIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

