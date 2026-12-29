// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitStoryboardShotGenerateRequest extends $dara.Model {
  /**
   * @remarks
   * For short drama generation, an empty string or omission indicates parallel generation. The value serial indicates one-click continuous shot generation for all shots in the storyboard. This field can be omitted during fixing. If explicitly specified, it must match the mode of the source quality inspection task.
   * 
   * @example
   * serial
   */
  mode?: string;
  /**
   * @remarks
   * The composite task parameters for short dramas, specified as a JSON object string. Set action=review to enable quality inspection, or action=fix to perform fixing. For fixing, the issues field is required. Each item must include a shotId and a non-empty array of problemId strings. You can use sourceJobId to specify the job ID of the source quality inspection. The requestToken can be used for deduplication of composite tasks.
   * 
   * @example
   * {"action":"review","requestToken":"review-001"}
   */
  params?: string;
  /**
   * @remarks
   * Required for parallel generation. Specify the IDs of the shots to be generated. All specified IDs must exist in the shots[] array of the storyboard. If any ID does not exist, the entire batch is rejected. Shots that are already being generated are directly included in the batch without duplicate submission. Omit this field for serial generation and fixing.
   * 
   * @example
   * "[\"shot_001\",\"shot_002\"]"
   */
  shotIds?: string;
  /**
   * @remarks
   * The storyboard ID.
   * 
   * @example
   * xxx134xxx
   */
  storyboardId?: string;
  static names(): { [key: string]: string } {
    return {
      mode: 'Mode',
      params: 'Params',
      shotIds: 'ShotIds',
      storyboardId: 'StoryboardId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mode: 'string',
      params: 'string',
      shotIds: 'string',
      storyboardId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

