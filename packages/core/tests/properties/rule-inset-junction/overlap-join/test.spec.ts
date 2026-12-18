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
        features: ['properties.rule-inset-junction'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          rule-inset-junction: overlap-join;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 36,
      message: messages.rejected(
        'properties.rule-inset-junction.overlap-join',
        '"overlap-join" value specified as rule-inset-junction',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/rule-inset-junction',
      ),
    },
  ],
});
