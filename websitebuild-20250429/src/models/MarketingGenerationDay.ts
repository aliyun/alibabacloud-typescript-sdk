// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MarketingGenerationDay extends $dara.Model {
  /**
   * @remarks
   * The number of article generation tasks on the day.
   * 
   * @example
   * 5
   */
  articleTasks?: number;
  /**
   * @remarks
   * The statistical date. Format: yyyy-MM-dd.
   * 
   * @example
   * 2026-11-26
   */
  date?: string;
  /**
   * @remarks
   * The number of image generation tasks on the day.
   * 
   * @example
   * 2
   */
  imageTasks?: number;
  /**
   * @remarks
   * The number of video generation tasks on the day.
   * 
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

