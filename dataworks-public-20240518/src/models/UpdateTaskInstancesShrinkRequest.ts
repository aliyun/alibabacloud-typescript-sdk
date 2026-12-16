// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateTaskInstancesShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The comment.
   * 
   * @example
   * this is a comment
   */
  comment?: string;
  /**
   * @remarks
   * The list of task instances to update. You can specify up to 50 items at a time. For each item, specify the instance ID and the attributes to update.
   */
  taskInstancesShrink?: string;
  static names(): { [key: string]: string } {
    return {
      comment: 'Comment',
      taskInstancesShrink: 'TaskInstances',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      taskInstancesShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

