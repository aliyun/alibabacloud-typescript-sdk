// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MarketingGenerationDay extends $dara.Model {
  /**
   * @example
   * 5
   */
  articleTasks?: number;
  /**
   * @example
   * 2026-11-26
   */
  date?: string;
  /**
   * @example
   * 2
   */
  imageTasks?: number;
  /**
   * @example
   * 1
   */
  videoTasks?: number;
  static names(): { [key: string]: string } {
    return {
      articleTasks: 'ArticleTasks',
      date: 'Date',
      imageTasks: 'ImageTasks',
      videoTasks: 'VideoTasks',
    };
  }

  static types(): { [key: string]: any } {
    return {
      articleTasks: 'number',
      date: 'string',
      imageTasks: 'number',
      videoTasks: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

