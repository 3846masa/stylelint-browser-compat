import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 112' }],
  reject: [
    {
      code: stripIndent`
        #id {
          content: image-set;
        }
      `,
      column: 12,
      endColumn: 21,
      endLine: 2,
      line: 2,
      message: messages.partiallySupported(
        'properties.content.image-set',
        '"image-set" value specified as content',
        'Chrome 112',
        'Support for <code>url</code> images only and <code>x</code> is the only supported resolution unit.',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/image/image-set',
      ),
    },
  ],
});
