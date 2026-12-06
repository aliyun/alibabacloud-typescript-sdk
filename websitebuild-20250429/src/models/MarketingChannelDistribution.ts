// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MarketingChannelDistribution extends $dara.Model {
  /**
   * @remarks
   * The number of articles in the channel.
   * 
   * @example
   * 5
   */
  articleCount?: number;
  /**
   * @remarks
   * The content distribution channel.
   * 
   * @example
   * WEBSITE
   */
  channel?: string;
  static names(): { [key: string]: string } {
    return {
      articleCount: 'ArticleCount',
      channel: 'Channel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      articleCount: 'number',
      channel: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

