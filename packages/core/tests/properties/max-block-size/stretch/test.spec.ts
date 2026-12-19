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
        features: ['properties.max-block-size'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          max-block-size: stretch;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.max-block-size.stretch',
        '"stretch" value specified as max-block-size',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-block-size',
      ),
    },
  ],
});
