// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CancelImageTestRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the image for which you want to cancel the test.
   * 
   * - If you omit `ProcessId`, the current test of the image is canceled. You can call the [ListImages](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListImages) operation to find the target image and confirm that `PagingInfo.ImageList[].PublishStage` is `Testing`.
   * - If you specify `ProcessId`, the specified test execution is canceled. Use the `Data.ProcessId` value returned when you call the [RunImageTest](https://api.aliyun.com/document/dataworks-public/2024-05-18/RunImageTest) operation for the same image.
   * 
   * This parameter is required.
   * 
   * @example
   * Custom_image_xxxx_xxxx
   */
  id?: string;
  /**
   * @remarks
   * The ID of the image test execution to cancel.
   * 
   * @example
   * 582d4896-d224-413b-b883-239eeebe0bc5
   */
  processId?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      processId: 'ProcessId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      processId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

