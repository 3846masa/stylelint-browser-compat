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
        features: ['properties.margin-inline-start'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          margin-inline-start: anchor-size;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 35,
      message: messages.rejected(
        'properties.margin-inline-start.anchor-size',
        '"anchor-size" value specified as margin-inline-start',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-inline-start',
      ),
    },
  ],
});
