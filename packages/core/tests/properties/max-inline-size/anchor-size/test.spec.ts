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
        features: ['properties.max-inline-size'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          max-inline-size: anchor-size;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.max-inline-size.anchor-size',
        '"anchor-size" value specified as max-inline-size',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-inline-size',
      ),
    },
  ],
});
