/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties.align-self'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          align-self: anchor-center;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.align-self.anchor-center',
        '"anchor-center" value specified as align-self',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-self',
      ),
    },
  ],
});
