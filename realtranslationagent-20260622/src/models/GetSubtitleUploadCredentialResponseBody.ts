// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSubtitleUploadCredentialResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The folder.
   */
  dir?: string;
  /**
   * @remarks
   * The expiration time in UNIX seconds.
   * 
   * @example
   * 1798561480
   */
  expireTime?: number;
  /**
   * @remarks
   * The upload endpoint.
   * 
   * @example
   * https://gtm-translate-service-prod.oss-cn-zhangjiakou.aliyuncs.com
   */
  host?: string;
  /**
   * @remarks
   * The object key used for uploading.
   */
  objectKey?: string;
  /**
   * @remarks
   * The credential scope.
   * 
   * @example
   * STS.jpiobVqGjSgca3as8LMSQspco/20261229/cn-zhangjiakou/oss/aliyun_v4_request
   */
  ossCredential?: string;
  /**
   * @remarks
   * The signature time.
   * 
   * @example
   * 20261229T160940Z
   */
  ossDate?: string;
  /**
   * @remarks
   * The signature version.
   * 
   * @example
   * OSS4-HMAC-SHA256
   */
  ossSignatureVersion?: string;
  /**
   * @remarks
   * The upload policy.
   * 
   * @example
   * eyJleHBpcmF0aW9uIjoiMjAyNi0xMi0yOVQxNjoyNDo0MC43MzRaIiwiY29uZGl0aW9ucyI6W3siYnVja2V0IjoiZ3RtLXRyYW5zbGF0ZS1zZXJ2aWNlLXByb2QifSx7Ingtb3NzLXNpZ25hdHVyZS12ZXJzaW9uIjoiT1NTNC1ITUFDLVNIQTI1NiJ9LHsieC1vc3MtY3JlZGVudGlhbCI6IlNUUy5qcGlvYlZxR2pTZ2NhM2FzOExNU1FzcGNvLzIwMjYxMjI5L2NuLXpoYW5namlha291L29zcy9hbGl5dW5fdjRfcmVxdWVzdCJ9LHsieC1vc3MtZGF0ZSI6IjIwMjYxMjI5VDE2MDk0MFoifSx7Ingtb3NzLXNlY3VyaXR5LXRva2VuIjoiQ0FJUzRBSjFxNkZ0NUIyeWZTaklpN1BjSk5qaW5KaEw1S1dJWXhYUWx6Z1pRZHg5bkxYSWpUejJJSGhNZjNGdEF1d2Z0L1UwbVdGVzdmb1NscnA2U0p0SVhsZUNadEY5NG94TjloMmdiNGZiNHpaa05uWEExTS9MSTNPYUxqS205dTJ3Q3J5TFliR3dVL09wYkUrKzVVMFg2TERtZERLa2NrVzRPSm1TOC9CT1pjZ1dXUS9LQmxndlJxMGhSRzFZcGRRZEtHSGFPTnUwTHhmdW1SQ3dOa2R6dlJkbWdtNE5nc2JXZ08va3MwT0MxQUNubXJkTS9kdXBlc0wwTVBNQlpza3ZENDJIdThWdGJiZkUzU0pxN0J4SHlieDdscVFzKzAyYzVvbkdXd1FLdjB6ZllyR0pvNE0wY0Y5akxxY21IdXRZdHZINmp2bHhwdUdXakludDFSZEdNS1JIWGo3WUFaeTYzZERZQ0hSdG0yZWN0MTJSMFIzdXBUUHZYdkdkMjJ0TUNmbnJLSnJJOTRkdkFHdlJHTTRSTzlETHE1NVdHZUZicnoycFAweXZ1ay9Zbi9TN0FTdUdFL1FFU1RhaFBUdjd0UVJjRHZzV0N5V01YOEVnQWZhK0dzZHVHb0FCckFQU21uNmM2Uzk3TlU4N3NVT0ZyVkUxYWxjZGpOdUhZQXAxUlpQeWg2YU11QnViaGlrQ0JFQVhFZndMakw2U0RLMXE4ZkZxSmx5VjVFOU5tV0RaY09ZVGZCMVhQNWZqcFdUNWVjRjkrZktva21JdFZGQlRvK2NZS0xBVHZ6ZTdpMEhNbkhwa0JIT2RxcUp5M3BqbW1Kd3RmOU4zdzZHMkJobUlocEZZZXRjZ0FBPT0ifSxbImNvbnRlbnQtbGVuZ3RoLXJhbmdlIiwxLDIwOTcxNTJdLFsiZXEiLCIkc3VjY2Vzc19hY3Rpb25fc3RhdHVzIiwiMjAwIl0sWyJlcSIsIiRrZXkiLCJ2aWRlby10cmFuc2xhdGUvY3VzdG9tLXN1YnRpdGxlLzY4NjQ1L3VwbG9hZC9zdWJ0aXRsZS5zcnQi****
   */
  policy?: string;
  /**
   * @remarks
   * The security token.
   * 
   * @example
   * CAIS4AJ1q6Ft5B2yfSjIi7PcJNjinJhL5KWIYxXQlzgZQdx9nLXIjTz2IHhMf3FtAuwft/U0mWFW7foSlrp6SJtIXleCZtF94oxN9h2gb4fb4zZkNnXA1M/LI3OaLjKm9u2wCryLYbGwU/OpbE++5U0X6LDmdDKkckW4OJmS8/BOZcgWWQ/KBlgvRq0hRG1YpdQdKGHaONu0LxfumRCwNkdzvRdmgm4NgsbWgO/ks0OC1ACnmrdM/dupesL0MPMBZskvD42Hu8VtbbfE3SJq7BxHybx7lqQs+02c5onGWwQKv0zfYrGJo4M0cF9jLqcmHutYtvH6jvlxpuGWjInt1RdGMKRHXj7YAZy63dDYCHRtm2ect12R0R3upTPvXvGd22tMCfnrKJrI94dvAGvRGM4RO9DLq55WGeFbrz2pP0yvuk/Yn/S7ASuGE/QESTahPTv7tQRcDvsWCyWMX8EgAfa+GsduGoABrAPSmn6c6S97NU87sUOFrVE1alcdjNuHYAp1RZPyh6aMuBubhikCBEAXEfwLjL6SDK1q8fFqJlyV5E9NmWDZcOYTfB1XP5fjpWT5ecF9+fKokmItVFBTo+cYKLATvze7i0HMnHpkBHOdqqJy3pjmmJwtf9N3w6G2BhmIhpFYetcg****
   */
  securityToken?: string;
  /**
   * @remarks
   * The signature.
   * 
   * @example
   * 4f43116fdd823b46f3f9972d2c448f87bbb61f8ed186897aaf737af38df4****
   */
  signature?: string;
  static names(): { [key: string]: string } {
    return {
      dir: 'Dir',
      expireTime: 'ExpireTime',
      host: 'Host',
      objectKey: 'ObjectKey',
      ossCredential: 'OssCredential',
      ossDate: 'OssDate',
      ossSignatureVersion: 'OssSignatureVersion',
      policy: 'Policy',
      securityToken: 'SecurityToken',
      signature: 'Signature',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dir: 'string',
      expireTime: 'number',
      host: 'string',
      objectKey: 'string',
      ossCredential: 'string',
      ossDate: 'string',
      ossSignatureVersion: 'string',
      policy: 'string',
      securityToken: 'string',
      signature: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSubtitleUploadCredentialResponseBody extends $dara.Model {
  /**
   * @remarks
   * The return code.
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * The business data.
   */
  data?: GetSubtitleUploadCredentialResponseBodyData;
  /**
   * @remarks
   * The return message.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 9F80A58B-DFBA-55A1-B9D2-819B32904127
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: GetSubtitleUploadCredentialResponseBodyData,
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

