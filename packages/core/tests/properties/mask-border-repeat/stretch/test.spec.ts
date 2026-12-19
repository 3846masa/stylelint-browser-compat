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
        features: ['properties.mask-border-repeat'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          mask-border-repeat: stretch;
        }
      `,
      line: 2,
      column: 23,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.mask-border-repeat.stretch',
        '"stretch" value specified as mask-border-repeat',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-border-repeat',
      ),
    },
  ],
});
